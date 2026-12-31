-- Video dei trick: online va solo quello che uno sceglie, e lo vede solo la crew in cui l'ha messo.
create table public.video (
  id uuid primary key default gen_random_uuid(),
  utente uuid not null references auth.users(id) on delete cascade,
  crew_id uuid references public.crew(id) on delete set null, -- cambi crew: la nuova non vede quelli messi nella vecchia
  trick text not null check (trick ~ '^[a-z0-9-]{3,60}$'),
  estensione text not null check (estensione in ('mp4', 'webm')),
  pronto boolean not null default false, -- vero quando i file sono arrivati tutti
  nascosto boolean not null default false,
  creato timestamptz not null default now(),
  unique (utente, trick)
);
create index video_crew on public.video (crew_id, creato desc);
create table public.segnalazioni_video (
  video_id uuid not null references public.video(id) on delete cascade,
  utente uuid not null references auth.users(id) on delete cascade,
  motivo text not null check (motivo in ('persone', 'pericoloso', 'offensivo', 'altro')),
  quando timestamptz not null default now(),
  primary key (video_id, utente)
);
create index segnalazioni_video_utente on public.segnalazioni_video (utente);

create function privato.ho_segnalato(v uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.segnalazioni_video where video_id = v and utente = auth.uid()) $$;
create function privato.vede_video(v uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.video x where x.id = v and (x.utente = auth.uid() or (x.pronto and not x.nascosto and x.crew_id = privato.mia_crew() and privato.compagno(x.utente) and not privato.ho_segnalato(x.id)))) $$;
-- un file si vede, si carica e si toglie solo se corrisponde a una riga: utente/video.mp4 oppure utente/video.jpg
create function privato.vede_file_video(n text) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.video x where n in (x.utente || '/' || x.id || '.' || x.estensione, x.utente || '/' || x.id || '.jpg') and privato.vede_video(x.id)) $$;
create function privato.mio_file_video(n text) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.video x where x.utente = auth.uid() and n in (x.utente || '/' || x.id || '.' || x.estensione, x.utente || '/' || x.id || '.jpg')) $$;
create function privato.video_senza_file(v uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select not exists (select 1 from public.video x join storage.objects o on o.bucket_id = 'video' and o.name in (x.utente || '/' || x.id || '.' || x.estensione, x.utente || '/' || x.id || '.jpg') where x.id = v) $$;
revoke all on function privato.ho_segnalato(uuid), privato.vede_video(uuid), privato.vede_file_video(text), privato.mio_file_video(text), privato.video_senza_file(uuid) from public, anon;
grant execute on function privato.ho_segnalato(uuid), privato.vede_video(uuid), privato.vede_file_video(text), privato.mio_file_video(text), privato.video_senza_file(uuid) to authenticated;

alter table public.video enable row level security; alter table public.segnalazioni_video enable row level security;
revoke all on public.video, public.segnalazioni_video from anon, authenticated;
grant select, delete on public.video to authenticated;
grant insert (id, utente, crew_id, trick, estensione) on public.video to authenticated;
grant update (pronto) on public.video to authenticated;
grant insert on public.segnalazioni_video to authenticated;

create policy "vedi i tuoi e quelli della crew" on public.video for select to authenticated using (utente = (select auth.uid()) or (pronto and not nascosto and crew_id = (select privato.mia_crew()) and privato.compagno(utente) and not privato.ho_segnalato(id)));
create policy "metti i tuoi nella tua crew" on public.video for insert to authenticated with check (utente = (select auth.uid()) and crew_id = (select privato.mia_crew()));
create policy "segni che sono pronti" on public.video for update to authenticated using (utente = (select auth.uid())) with check (utente = (select auth.uid()));
create policy "togli i tuoi, prima i file" on public.video for delete to authenticated using (utente = (select auth.uid()) and privato.video_senza_file(id));
create policy "segnali un video che vedi" on public.segnalazioni_video for insert to authenticated with check (utente = (select auth.uid()) and privato.vede_video(video_id) and not privato.mio_file_video((select x.utente || '/' || x.id || '.jpg' from public.video x where x.id = video_id)));

create function privato.prima_video() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.video where utente = new.utente) >= 12 then raise exception 'troppi_video'; end if; return new; end $$;
create trigger prima_video before insert on public.video for each row execute function privato.prima_video();
create function privato.dopo_segnalazione_video() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.segnalazioni_video where video_id = new.video_id) >= 2 then update public.video set nascosto = true where id = new.video_id; end if; return null; end $$;
create trigger dopo_segnalazione_video after insert on public.segnalazioni_video for each row execute function privato.dopo_segnalazione_video();
revoke all on function privato.prima_video(), privato.dopo_segnalazione_video() from public, anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('video', 'video', false, 12000000, array['video/mp4', 'video/webm', 'image/jpeg']);
create policy "video: vedi" on storage.objects for select to authenticated using (bucket_id = 'video' and privato.vede_file_video(name));
create policy "video: carichi" on storage.objects for insert to authenticated with check (bucket_id = 'video' and privato.mio_file_video(name));
create policy "video: togli" on storage.objects for delete to authenticated using (bucket_id = 'video' and privato.mio_file_video(name));
