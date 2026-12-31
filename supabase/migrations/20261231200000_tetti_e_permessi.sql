-- nessuno puo' riempire il database: tetti per account, larghi abbastanza da non dare fastidio
create function privato.prima_rispetto() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.rispetti where da = new.da) >= 3000 then raise exception 'troppe_righe'; end if; return new; end $$;
create trigger prima_rispetto before insert on public.rispetti for each row execute function privato.prima_rispetto();
create function privato.prima_chiuso() returns trigger language plpgsql security definer set search_path = '' as $$
begin if (select count(*) from public.spot_chiusi where utente = new.utente) >= 3000 then raise exception 'troppe_righe'; end if; return new; end $$;
create trigger prima_chiuso before insert on public.spot_chiusi for each row execute function privato.prima_chiuso();
create function privato.prima_segn() returns trigger language plpgsql security definer set search_path = '' as $$
declare n int; begin execute format('select count(*) from public.%I where utente = $1', tg_table_name) into n using new.utente; if n >= 200 then raise exception 'troppe_segnalazioni'; end if; return new; end $$;
create trigger prima_segn before insert on public.segnalazioni for each row execute function privato.prima_segn();
create trigger prima_segn before insert on public.segnalazioni_video for each row execute function privato.prima_segn();
-- le funzioni dei trigger non le deve chiamare nessuno
revoke all on function privato.prima_rispetto(), privato.prima_chiuso(), privato.prima_segn(), privato.dopo_segnalazione(), privato.dopo_uscita(), privato.prima_crew_via(), privato.prima_ritrovo(), privato.prima_spot() from public, anon, authenticated;
