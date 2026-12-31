-- «Segnala un problema»: chi ha un account scrive a chi cura l'app. Le legge solo un moderatore.
create table public.problemi (
  id uuid primary key default gen_random_uuid(),
  utente uuid not null references auth.users(id) on delete cascade,
  testo text not null check (char_length(btrim(testo)) between 3 and 600),
  pagina text not null default '' check (char_length(pagina) <= 60),
  telefono text not null default '' check (char_length(telefono) <= 200),
  errore text not null default '' check (char_length(errore) <= 300),
  quando timestamptz not null default now(),
  chiuso timestamptz
);
create index problemi_utente on public.problemi (utente, quando);
create index problemi_aperti on public.problemi (quando) where chiuso is null;
alter table public.problemi enable row level security;
revoke all on public.problemi from public, anon, authenticated;
grant insert (utente, testo, pagina, telefono, errore) on public.problemi to authenticated;
create policy "scrivi i tuoi" on public.problemi for insert to authenticated with check (utente = (select auth.uid()));

create function privato.prima_problema() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.problemi where utente = new.utente and quando > now() - interval '1 day') >= 10 or (select count(*) from public.problemi where utente = new.utente) >= 200 then raise exception 'troppi_problemi'; end if;
  return new;
end $$;
create trigger prima_problema before insert on public.problemi for each row execute function privato.prima_problema();
revoke all on function privato.prima_problema() from public, anon, authenticated;

create function public.mod_problemi() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'non_puoi'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'nome', p.nome, 'testo', q.testo, 'pagina', q.pagina, 'telefono', q.telefono, 'errore', q.errore, 'quando', q.quando) order by q.quando desc)
    from (select * from public.problemi where chiuso is null order by quando desc limit 100) q left join public.profili p on p.id = q.utente), '[]'::jsonb);
end $$;
create function public.mod_problema_chiudi(quale uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'non_puoi'; end if;
  update public.problemi set chiuso = now() where id = quale and chiuso is null; if not found then raise exception 'non_puoi'; end if;
end $$;
revoke all on function public.mod_problemi(), public.mod_problema_chiudi(uuid) from public, anon;
grant execute on function public.mod_problemi(), public.mod_problema_chiudi(uuid) to authenticated;
