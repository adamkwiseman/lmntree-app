CREATE OR REPLACE FUNCTION lmn_code_v1.recording_progress(p_action text, p_proof text, p_lesson bigint, p_mark text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid; l public.lessons%rowtype; k text; manga_marks jsonb;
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
  -- Unit 2 manga is an opt-in approved revision; classic callers remain unchanged.
  if p_action in ('study-card-manga2','complete-study-manga2') then
    if l.unit_id<>2 or l.lesson_number not between 1 and 12 then
      return jsonb_build_object('error','unavailable');
    end if;
    manga_marks := ('{"1":{"U2_L01_S001":"75","U2_L01_S002":"76","U2_L01_S003":"77","U2_L01_S004":"78","U2_L01_S005":"79","U2_L01_S006":"80","U2_L01_S009":"83","U2_L01_S007":"81","U2_L01_S008":"82","U2_L01_S010":"84","U2_L01_S019":"93","U2_L01_S020":"94","U2_L01_S021":"95","U2_L01_S022":"96","U2_L01_S038":"112","U2_L01_S028":"102","U2_L01_S033":"107","U2_L01_S036":"110","U2_L01_S014":"88","U2_L01_S015":"89","U2_L01_S016":"90","U2_L01_S017":"91","U2_L01_S018":"92","U2_L01_S041":"115","U2_L01_S043":"117","U2_L01_S045":"119","U2_L01_S046":"120","U2_L01_S047":"121","U2_L01_S049":"123","U2_L01_S050":"124","U2_L01_S051":"125","U2_L01_S052":"126","U2_L01_S053":"127","U2_L01_S054":"128","U2_L01_S059":"133"},"2":{"U2_L02_S001":"135","U2_L02_S002":"136","U2_L02_S003":"137","U2_L02_S004":null,"U2_L02_S005":null,"U2_L02_S007":null,"U2_L02_S011":"20601","U2_L02_S012":"20602","U2_L02_S013":null,"U2_L02_S016":"20606","U2_L02_S017":null,"U2_L02_S018":"20605","U2_L02_S021":null,"U2_L02_S022":"20612","U2_L02_S025":null,"U2_L02_S026":"20613","U2_L02_S027":null,"U2_L02_S029":null,"U2_L02_S032":null,"U2_L02_S020":"20610","U2_L02_S033":null,"U2_L02_S035":null,"U2_L02_S019":"20609","U2_L02_S036":null,"U2_L02_S041":null,"U2_L02_S042":"20619","U2_L02_S043":null,"U2_L02_S044":"20620","U2_L02_S045":"20621","U2_L02_S046":"20622","U2_L02_S051":null,"U2_L02_S052":"20624","U2_L02_S053":null,"U2_L02_S057":null,"U2_L02_S058":null},"3":{"U2_L03_S001":"20701","U2_L03_S002":"20702","U2_L03_S004":null,"U2_L03_S005":null,"U2_L03_S007":"20705","U2_L03_S008":null,"U2_L03_S011":null,"U2_L03_S012":null,"U2_L03_S013":null,"U2_L03_S015":"20712","U2_L03_S016":null,"U2_L03_S017":null,"U2_L03_S018":null,"U2_L03_S021":null,"U2_L03_S022":"20713","U2_L03_S023":"20714","U2_L03_S024":null,"U2_L03_S025":"20704","U2_L03_S026":null,"U2_L03_S027":"20715","U2_L03_S029":"20708","U2_L03_S030":null,"U2_L03_S031":null,"U2_L03_S032":null,"U2_L03_S033":"20719","U2_L03_S034":"20718","U2_L03_S035":null,"U2_L03_S036":"20720","U2_L03_S045":null,"U2_L03_S046":null,"U2_L03_S051":"20725","U2_L03_S047":null,"U2_L03_S048":null,"U2_L03_S052":null},"4":{"U2_L04_S004":"144","U2_L04_S006":"145","U2_L04_S007":"146","U2_L04_S008":"147","U2_L04_S009":"148","U2_L04_S005":"151","U2_L04_S011":"152","U2_L04_S012":"153","U2_L04_S015":"156","U2_L04_S017":"158","U2_L04_S019":"161","U2_L04_S020":"163","U2_L04_S021":"164","U2_L04_S023":"166","U2_L04_S024":"167","U2_L04_S026":"169","U2_L04_S027":"170","U2_L04_S030":"173","U2_L04_S035":"178","U2_L04_S036":"179","U2_L04_S037":"180","U2_L04_S038":"181","U2_L04_S039":"182","U2_L04_S040":"183","U2_L04_S041":"184","U2_L04_S042":"185","U2_L04_S043":"186","U2_L04_S044":"187","U2_L04_S045":"188","U2_L04_S046":"189","U2_L04_S051":"194","U2_L04_S053":"196","U2_L04_S054":"197","U2_L04_S055":"198","U2_L04_S057":"200","U2_L04_S058":"201"},"5":{"U2_L05_S001":"204","U2_L05_S002":"205","U2_L05_S003":"206","U2_L05_S005":"208","U2_L05_S007":"210","U2_L05_S008":"211","U2_L05_S011":"214","U2_L05_S012":"215","U2_L05_S013":"216","U2_L05_S015":"218","U2_L05_S016":"219","U2_L05_S018":"221","U2_L05_S023":"226","U2_L05_S024":"227","U2_L05_S025":"228","U2_L05_S026":"229","U2_L05_S027":"230","U2_L05_S028":"231","U2_L05_S031":"234","U2_L05_S034":"237","U2_L05_S035":"238","U2_L05_S038":null,"U2_L05_S039":"242","U2_L05_S040":"243","U2_L05_S041":"244","U2_L05_S042":"245","U2_L05_S043":"246","U2_L05_S044":"247","U2_L05_S049":null,"U2_L05_S050":null,"U2_L05_S054":"257","U2_L05_S055":"258","U2_L05_S056":"259","U2_L05_S057":"260","U2_L05_S058":"261","U2_L05_S059":"262"},"6":{"U2_L06_S001":"264","U2_L06_S002":"265","U2_L06_S005":"268","U2_L06_S007":"275","U2_L06_S008":null,"U2_L06_S009":"277","U2_L06_S011":"279","U2_L06_S012":"280","U2_L06_S013":"281","U2_L06_S015":null,"U2_L06_S017":"285","U2_L06_S018":"286","U2_L06_S021":"289","U2_L06_S022":"291","U2_L06_S024":"293","U2_L06_S025":"294","U2_L06_S027":"296","U2_L06_S029":"298","U2_L06_S031":"300","U2_L06_S032":"301","U2_L06_S033":"302","U2_L06_S034":"303","U2_L06_S035":"304","U2_L06_S036":"305","U2_L06_S044":"312","U2_L06_S045":"313","U2_L06_S046":null,"U2_L06_S047":"315","U2_L06_S048":"316","U2_L06_S049":"317","U2_L06_S051":"319","U2_L06_S052":"320","U2_L06_S053":"321","U2_L06_S054":"322","U2_L06_S055":"323","U2_L06_S056":"324"},"7":{"U2_L07_S001":"329","U2_L07_S003":"331","U2_L07_S004":"332","U2_L07_S005":"333","U2_L07_S007":"335","U2_L07_S008":"336","U2_L07_S011":"342","U2_L07_S012":"343","U2_L07_S013":"344","U2_L07_S015":"346","U2_L07_S016":"347","U2_L07_S017":"348","U2_L07_S021":"352","U2_L07_S022":"353","U2_L07_S023":"354","U2_L07_S025":"356","U2_L07_S027":"358","U2_L07_S030":"361","U2_L07_S031":"362","U2_L07_S033":"364","U2_L07_S035":"366","U2_L07_S036":"367","U2_L07_S037":"368","U2_L07_S039":"371","U2_L07_S041":"373","U2_L07_S042":"374","U2_L07_S043":"375","U2_L07_S044":"376","U2_L07_S045":"377","U2_L07_S048":"385","U2_L07_S049":"381","U2_L07_S054":"386","U2_L07_S055":null,"U2_L07_S057":"389","U2_L07_S058":null,"U2_L07_S060":"392"},"8":{"U2_L08_S002":"394","U2_L08_S004":"396","U2_L08_S005":"397","U2_L08_S006":"398","U2_L08_S008":"400","U2_L08_S009":"401","U2_L08_S015":"407","U2_L08_S016":"408","U2_L08_S017":"409","U2_L08_S018":null,"U2_L08_S019":"411","U2_L08_S021":"413","U2_L08_S022":"414","U2_L08_S023":"415","U2_L08_S024":"416","U2_L08_S026":"418","U2_L08_S029":null,"U2_L08_S033":"425","U2_L08_S034":"426","U2_L08_S035":"427","U2_L08_S036":"428","U2_L08_S037":"429","U2_L08_S040":"432","U2_L08_S039":"431","U2_L08_S041":"433","U2_L08_S042":"434","U2_L08_S043":"435","U2_L08_S044":"436","U2_L08_S045":null,"U2_L08_S046":"438","U2_L08_S047":"439","U2_L08_S048":"441","U2_L08_S049":"442","U2_L08_S050":"443"},"9":{"U2_L09_S001":"454","U2_L09_S002":"455","U2_L09_S005":"458","U2_L09_S006":"459","U2_L09_S007":"460","U2_L09_S008":"461","U2_L09_S012":"465","U2_L09_S013":"466","U2_L09_S014":"467","U2_L09_S015":"468","U2_L09_S018":"471","U2_L09_S019":"472","U2_L09_S022":"475","U2_L09_S023":"476","U2_L09_S024":"477","U2_L09_S025":"478","U2_L09_S026":"479","U2_L09_S027":null,"U2_L09_S033":"484","U2_L09_S035":"485","U2_L09_S036":"486","U2_L09_S037":"487","U2_L09_S038":"488","U2_L09_S039":"489","U2_L09_S041":"491","U2_L09_S042":"492","U2_L09_S043":null,"U2_L09_S044":"494","U2_L09_S048":"498","U2_L09_S049":"499","U2_L09_S051":"501","U2_L09_S053":null,"U2_L09_S054":"504","U2_L09_S055":"505","U2_L09_S058":"510","U2_L09_S059":"509"},"10":{"U2_L10_S001":"511","U2_L10_S003":"514","U2_L10_S004":"516","U2_L10_S005":null,"U2_L10_S006":null,"U2_L10_S007":null,"U2_L10_S008":"518","U2_L10_S009":"519","U2_L10_S010":"520","U2_L10_S013":"524","U2_L10_S014":"525","U2_L10_S019":"528","U2_L10_S021":"529","U2_L10_S029":"534","U2_L10_S031":"540","U2_L10_S032":"541","U2_L10_S036":"545","U2_L10_S037":"547","U2_L10_S033":"542","U2_L10_S034":"543","U2_L10_S035":"544","U2_L10_S041":"552","U2_L10_S042":"553","U2_L10_S044":"555","U2_L10_S043":null,"U2_L10_S049":null,"U2_L10_S050":"558","U2_L10_S039":"537","U2_L10_S051":"560","U2_L10_S052":"561","U2_L10_S053":"564","U2_L10_S054":null,"U2_L10_S055":"565","U2_L10_S058":null},"11":{"U2_L11_S002":"573","U2_L11_S003":"574","U2_L11_S004":"575","U2_L11_S005":"576","U2_L11_S006":null,"U2_L11_S007":"579","U2_L11_S008":"580","U2_L11_S009":"581","U2_L11_S010":null,"U2_L11_S011":"584","U2_L11_S012":"585","U2_L11_S013":"586","U2_L11_S014":"587","U2_L11_S015":"588","U2_L11_S016":null,"U2_L11_S017":null,"U2_L11_S018":null,"U2_L11_S019":null,"U2_L11_S020":null,"U2_L11_S031":"599","U2_L11_S032":"600","U2_L11_S033":"601","U2_L11_S034":"602","U2_L11_S035":"603","U2_L11_S037":"605","U2_L11_S041":"609","U2_L11_S043":"611","U2_L11_S045":"613","U2_L11_S046":"614","U2_L11_S054":"622","U2_L11_S056":"625"},"12":{"U2_L12_S001":"629","U2_L12_S002":"630","U2_L12_S003":"631","U2_L12_S005":"633","U2_L12_S009":"637","U2_L12_S010":"638","U2_L12_S011":null,"U2_L12_S012":null,"U2_L12_S015":null,"U2_L12_S017":null,"U2_L12_S018":null,"U2_L12_S019":"647","U2_L12_S021":"649","U2_L12_S022":"650","U2_L12_S023":"651","U2_L12_S027":"655","U2_L12_S028":"656","U2_L12_S029":"657","U2_L12_S033":"661","U2_L12_S034":"662","U2_L12_S035":"663","U2_L12_S036":"664","U2_L12_S037":"665","U2_L12_S039":null,"U2_L12_S041":"669","U2_L12_S042":"670","U2_L12_S044":"672","U2_L12_S045":"673","U2_L12_S046":"674","U2_L12_S048":"676","U2_L12_S051":null,"U2_L12_S052":null,"U2_L12_S054":null,"U2_L12_S055":null,"U2_L12_S057":null,"U2_L12_S058":"679"}}'::jsonb)->l.lesson_number::text;
    if manga_marks is null or jsonb_typeof(manga_marks)<>'object' then
      return jsonb_build_object('error','unavailable');
    end if;
    if p_action='study-card-manga2' then
      if p_mark is null or length(p_mark)>96 or not (manga_marks ? p_mark) then
        return jsonb_build_object('error','unavailable');
      end if;
      insert into lmn_code_v1.checkpoints(learner,lesson,kind,mark)
        values(u,l.id,'study-card',p_mark) on conflict do nothing;
      return jsonb_build_object('ok',true);
    end if;
    if exists(select 1 from jsonb_each_text(manga_marks) as m(mark,old_mark)
       where not exists(select 1 from lmn_code_v1.checkpoints c
           where c.learner=u and c.lesson=l.id and c.kind='study-card'
             and (c.mark=m.mark or c.mark=m.old_mark))) then
      return jsonb_build_object('error','missing');
    end if;
    return lmn_code_v1.dispatch('finish',p_proof,p_lesson,'speak');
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
$function$;

DO $qa$
DECLARE trial uuid; token text; lesson bigint; other_lesson bigint; result jsonb; mark text; previous text;
BEGIN
 BEGIN
  SELECT id INTO STRICT lesson FROM public.lessons WHERE unit_id=2 AND lesson_number=8;
  SELECT id INTO STRICT other_lesson FROM public.lessons WHERE unit_id=1 AND lesson_number=1;
  token := replace(pg_catalog.gen_random_uuid()::text||pg_catalog.gen_random_uuid()::text,'-','');
  INSERT INTO lmn_code_v1.learners(digest) VALUES(pg_catalog.sha256(pg_catalog.convert_to(token||'manga-qa','UTF8'))) RETURNING id INTO trial;
  INSERT INTO lmn_code_v1.sessions(digest,learner,expires) VALUES(pg_catalog.sha256(pg_catalog.convert_to(token,'UTF8')),trial,now()+interval '1 minute');
  INSERT INTO lmn_code_v1.steps(learner,lesson,video,speak) VALUES(trial,lesson,true,false),(trial,other_lesson,true,false);
  result:=public.lmn_recording_progress_v1('study-card-manga2',token,other_lesson,'U2_L08_S002');
  IF result->>'error' IS DISTINCT FROM 'unavailable' THEN RAISE EXCEPTION 'QA: cross-unit accepted'; END IF;
  result:=public.lmn_recording_progress_v1('study-card-manga2',token,lesson,'U2_L08_S999');
  IF result->>'error' IS DISTINCT FROM 'unavailable' THEN RAISE EXCEPTION 'QA: unknown card accepted'; END IF;
  result:=public.lmn_recording_progress_v1('complete-study-manga2',token,lesson,NULL);
  IF result->>'error' IS DISTINCT FROM 'missing' THEN RAISE EXCEPTION 'QA: early finish accepted'; END IF;
  INSERT INTO lmn_code_v1.checkpoints(learner,lesson,kind,mark) VALUES(trial,lesson,'study-card','394');
  FOREACH mark IN ARRAY ARRAY['U2_L08_S004','U2_L08_S005','U2_L08_S006','U2_L08_S008','U2_L08_S009','U2_L08_S015','U2_L08_S016','U2_L08_S017','U2_L08_S018','U2_L08_S019','U2_L08_S021','U2_L08_S022','U2_L08_S023','U2_L08_S024','U2_L08_S026','U2_L08_S029','U2_L08_S033','U2_L08_S034','U2_L08_S035','U2_L08_S036','U2_L08_S037','U2_L08_S040','U2_L08_S039','U2_L08_S041','U2_L08_S042','U2_L08_S043','U2_L08_S044','U2_L08_S045','U2_L08_S046','U2_L08_S047','U2_L08_S048','U2_L08_S049','U2_L08_S050'] LOOP
    result:=public.lmn_recording_progress_v1('study-card-manga2',token,lesson,mark);
    IF result->>'ok' IS DISTINCT FROM 'true' THEN RAISE EXCEPTION 'QA: valid card rejected'; END IF;
  END LOOP;
  result:=public.lmn_recording_progress_v1('complete-study-manga2',token,lesson,NULL);
  IF (result->'steps'->lesson::text->>'speak') IS DISTINCT FROM 'true' THEN RAISE EXCEPTION 'QA: completion failed'; END IF;
  result:=public.lmn_recording_progress_v1('practice-card',token,lesson,'sb1:0:abcd');
  IF result->>'ok' IS DISTINCT FROM 'true' THEN RAISE EXCEPTION 'QA: practice gate regression'; END IF;
  -- Always roll back synthetic QA records; the exception is caught only here.
  RAISE SQLSTATE 'ZX001' USING MESSAGE='QA fixture rollback';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN NULL;
 END;
END $qa$;

