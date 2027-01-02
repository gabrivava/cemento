-- Chi usa l'app: l'ultima volta che ognuno l'ha aperta. La legge solo chi modera, senza email.
create table privato.visti (
  utente uuid primary key references auth.users(id) on delete cascade,
  quando timestamptz not null default now()
);
alter table privato.visti enable row level security; -- nessuna regola: si passa solo dalle due funzioni
revoke all on privato.visti from public, anon, authenticated;

create function public.sono_qui() returns void language sql volatile security definer set search_path = '' as
$$ insert into privato.visti as v (utente) select (select auth.uid()) where (select auth.uid()) is not null
   on conflict (utente) do update set quando = now() where v.quando < now() - interval '20 seconds' $$;

create function public.mod_utenti() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not privato.moderatore() then raise exception 'solo per i moderatori' using errcode = '42501'; end if;
  return jsonb_build_object('ora', now(), 'totale', (select count(*) from auth.users), 'lista', coalesce((
    select jsonb_agg(jsonb_build_object('id', x.id, 'nome', x.nome, 'crew', x.crew, 'iscritto', x.iscritto, 'visto', x.visto, 'trick', x.trick) order by x.visto desc nulls last, x.iscritto desc) from (
      select u.id, p.nome, c.nome as crew, u.created_at as iscritto, greatest(v.quando, case when g.aggiornato > now() then now() else g.aggiornato end) as visto,
        case when jsonb_typeof(g.stato->'fatti') = 'object' then (select count(*) from jsonb_object_keys(g.stato->'fatti')) else 0 end as trick
      from auth.users u left join public.profili p on p.id = u.id left join public.progressi g on g.id = u.id left join privato.visti v on v.utente = u.id
        left join public.membri m on m.utente = u.id left join public.crew c on c.id = m.crew_id
      order by greatest(v.quando, case when g.aggiornato > now() then now() else g.aggiornato end) desc nulls last, u.created_at desc limit 200) x), '[]'::jsonb));
end $$;
revoke all on function public.sono_qui(), public.mod_utenti() from public, anon;
grant execute on function public.sono_qui(), public.mod_utenti() to authenticated;
