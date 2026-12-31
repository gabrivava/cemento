-- Gli spot li vede solo la crew: niente piu' spot pubblici ne' segnalazioni.
-- Le colonne pubblico, pubblicato e nascosto e la tabella segnalazioni restano, ferme: nessuno puo' piu' scriverci.
update public.spot set pubblico = false where pubblico;

drop policy "vedi gli spot della crew e quelli pubblici" on public.spot;
create policy "vedi gli spot della crew" on public.spot for select to authenticated using (crew_id = (select privato.mia_crew()));

-- da qui passano anche le foto, i trick chiusi e i ritrovi
create or replace function privato.vede_spot(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.spot where id = s and crew_id = privato.mia_crew()) $$;

revoke all on function public.spot_pubblico(uuid, boolean) from public, anon, authenticated;
drop policy "segnali uno spot pubblico" on public.segnalazioni;
revoke all on public.segnalazioni from anon, authenticated;

-- se la crew sparisce, spariscono tutti i suoi spot
create or replace function privato.prima_crew_via() returns trigger language plpgsql security definer set search_path = '' as $$
begin delete from public.spot where crew_id = old.id; return old; end $$;
