-- Save only completed exercise markers; voice and scores never leave the browser.
create table if not exists lmn_code_v1.checkpoints (
  learner uuid not null references lmn_code_v1.learners(id) on delete cascade,
  lesson bigint not null references public.lessons(id) on delete cascade,
  kind text not null check (kind in ('study-card','practice-card','stage')),
  mark text not null check (length(mark) between 1 and 96),
  primary key (learner,lesson,kind,mark)
);
alter table lmn_code_v1.checkpoints enable row level security;
revoke all on table lmn_code_v1.checkpoints from public, anon, authenticated;

create or replace function lmn_code_v1.recording_progress(p_action text,p_proof text,p_lesson bigint,p_mark text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid; l public.lessons%rowtype; k text;
begin
  if p_proof is null or length(p_proof)<>64 or p_proof !~ '^[a-f0-9]{64}$' then
    return jsonb_build_object('error','expired');
  end if;
  select learner into u from lmn_code_v1.sessions
    where digest=pg_catalog.sha256(pg_catalog.convert_to(p_proof,'UTF8')) and expires>now() for update;
  if u is null then return jsonb_build_object('error','expired'); end if;
  if p_action='state' then
    return jsonb_build_object('marks',coalesce((
      select jsonb_agg(jsonb_build_array(c.lesson,c.kind,c.mark))
        from lmn_code_v1.checkpoints c where c.learner=u
    ),'[]'::jsonb));
  end if;
  select * into l from public.lessons where id=p_lesson and unit_id in (1,2) and lesson_number between 1 and 15;
  if l.id is null then return jsonb_build_object('error','unavailable'); end if;
  if coalesce(l.video_url,'')<>'' and not exists
     (select 1 from lmn_code_v1.steps s where s.learner=u and s.lesson=l.id and s.video) then
    return jsonb_build_object('error','locked');
  end if;
  if p_action='complete-study' then
    if not exists(select 1 from public.cards where lesson_id=l.id)
       or exists(select 1 from public.cards d where d.lesson_id=l.id and not exists(
          select 1 from lmn_code_v1.checkpoints c where c.learner=u and c.lesson=l.id
            and c.kind='study-card' and c.mark=d.id::text)) then
      return jsonb_build_object('error','missing');
    end if;
    return lmn_code_v1.dispatch('finish',p_proof,p_lesson,'speak');
  end if;
  if p_mark is null or length(p_mark)>96 then return jsonb_build_object('error','unavailable'); end if;
  k:=p_action;
  if k='study-card' then
    if p_mark !~ '^[1-9][0-9]{0,17}$'
       or not exists(select 1 from public.cards d where d.id=case when p_mark ~ '^[1-9][0-9]{0,17}$' then p_mark::bigint end and d.lesson_id=l.id) then
      return jsonb_build_object('error','unavailable');
    end if;
  elsif k in ('practice-card','stage') then
    if not exists(select 1 from lmn_code_v1.steps s where s.learner=u and s.lesson=l.id and s.speak) then
      return jsonb_build_object('error','locked');
    end if;
    if k='practice-card' then
      if p_mark !~ '^[a-zA-Z0-9_.:-]{1,90}$' then return jsonb_build_object('error','unavailable'); end if;
      -- Bound per-lesson marks to more than the longest supported deck.
      if (select count(*) from lmn_code_v1.checkpoints c where c.learner=u and c.lesson=l.id and c.kind=k)>=100
         and not exists(select 1 from lmn_code_v1.checkpoints c where c.learner=u and c.lesson=l.id and c.kind=k and c.mark=p_mark) then
        return jsonb_build_object('error','unavailable');
      end if;
    elsif p_mark not in ('practice','play','assessment') then
      return jsonb_build_object('error','unavailable');
    elsif p_mark in ('play','assessment') and not exists(
      select 1 from lmn_code_v1.checkpoints c where c.learner=u and c.lesson=l.id and c.kind='stage'
        and c.mark=case p_mark when 'play' then 'practice' else 'play' end) then
      return jsonb_build_object('error','locked');
    end if;
  else
    return jsonb_build_object('error','unavailable');
  end if;
  insert into lmn_code_v1.checkpoints(learner,lesson,kind,mark) values(u,l.id,k,p_mark) on conflict do nothing;
  return jsonb_build_object('ok',true);
end
$$;

create or replace function public.lmn_recording_progress_v1(p_action text,p_proof text,p_lesson bigint default null,p_mark text default null)
returns jsonb language sql set search_path='' as $$
  select lmn_code_v1.recording_progress(p_action,p_proof,p_lesson,p_mark)
$$;
revoke all on function lmn_code_v1.recording_progress(text,text,bigint,text) from public;
revoke all on function public.lmn_recording_progress_v1(text,text,bigint,text) from public;
grant execute on function lmn_code_v1.recording_progress(text,text,bigint,text) to anon, authenticated;
grant execute on function public.lmn_recording_progress_v1(text,text,bigint,text) to anon, authenticated;
