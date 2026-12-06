window.profileTestSeed={"schedule":{"subjects":["Математика","Иностранный язык","Информатика"],"teachers":["Преподаватель"],"labels":{"AIP101":"АИП 101"},"infos":{"AIP101":{"course":1,"mode":"Очная"}},"groups":{"AIP101":[[1,1,1,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[1,2,2,0,"417/1",1,"",1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"10:20","11:55"],[2,1,2,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[2,2,0,0,"417/1",1,"",1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"10:20","11:55"],[3,1,0,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[3,2,1,0,"417/1",1,"",1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"10:20","11:55"],[4,1,1,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[4,2,2,0,"417/1",1,"",1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"10:20","11:55"],[5,1,2,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[6,1,0,0,"213/1",1,"",0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"08:30","10:05"],[6,2,1,0,"417/1",1,"",1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"10:20","11:55"]]}},"catalog":[{"group_key":"AIP101","label":"АИП 101","course":1,"study_mode":"Очная","has_subgroups":true}]};
(() => {
  const NativeFetch = window.fetch.bind(window);
  const seed = window.profileTestSeed;
  const admin = {id:'5d286ebd-3607-4d51-ac01-6048244b269f',email:'admin@example.invalid'};
  const student = {id:'0de624fb-5e9c-4834-8f96-1459885966de',email:'student@example.invalid'};
  const group = seed.catalog.find(x => x.has_subgroups);
  const fixtures = {
    [admin.id]: {first_name:'Алексей',last_name:'Тестов',patronymic:'',group_key:group.group_key,subgroup:1,nickname:'Админ'},
    [student.id]: {first_name:'Тест',last_name:'Студент',patronymic:'',group_key:group.group_key,subgroup:2,nickname:'Клевер'}
  };
  const fromStorage = (key, fallback = {}) => JSON.parse(window.bgauBetaStorage.getItem('fixture-'+key) || JSON.stringify(fallback));
  const store = (key,value) => window.bgauBetaStorage.setItem('fixture-'+key,JSON.stringify(value));
  const json = (data,status=200) => new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
  const noContent = () => new Response(null,{status:204});
  const role = id => id === admin.id ? 'admin' : fromStorage('roles')[id] || 'student';
  const access = id => !id ? 'sign_in' : fromStorage('banned')[id] ? 'banned' : role(id) === 'admin' || fromStorage('profiles',fixtures)[id] ? 'ready' : 'profile_required';
  const info = user => ({...user,aud:'authenticated',role:'authenticated',app_metadata:{provider:'email'},user_metadata:{},created_at:'2026-10-26T12:00:00Z',email_confirmed_at:'2026-10-26T12:00:00Z'});
  window.fetch = async (input, init) => {
    const request = new Request(input,init);
    const url = new URL(request.url);
    if (url.hostname !== 'bashgau-beta.invalid') {
      if (url.origin !== location.origin) throw new Error('Demo uses local data only');
      return NativeFetch(request);
    }
    const match = request.headers.get('authorization')?.split('.')[1];
    const id = match ? JSON.parse(atob(match)).sub : null;
    const path = url.pathname.split('/').at(-1);
    if(path==='token'){
      const {email}=await request.json();
      const user=info(email===admin.email?admin:student);
      const time = Math.floor(Date.now()/1000);
      const token = [btoa('{"alg":"HS256","typ":"JWT"}'),btoa(JSON.stringify({sub:user.id,iat:time,exp:time+3600})), 'fixture'].join('.');
      return json({access_token:token,token_type:'bearer',expires_in:3600,refresh_token:'fixture-refresh',user});
    }
    if(path==='signup'){
      const {email,data}=await request.json();
      store('signup',{email,profile:data.bgau_profile});
      if (window.bgauBetaStorage.getItem('fixture-autoconfirm') === 'true') {
        store('profiles',{...fromStorage('profiles',fixtures),[student.id]:data.bgau_profile});
        const user=info({...student,email});
        const time=Math.floor(Date.now()/1000);
        const token=[btoa('{"alg":"HS256","typ":"JWT"}'),btoa(JSON.stringify({sub:user.id,iat:time,exp:time+3600})), 'fixture'].join('.');
        return json({access_token:token,token_type:'bearer',expires_in:3600,refresh_token:'fixture-refresh',user});
      }
      return json(info({email,id:'69305254-3421-4d89-9d9b-70e7b8eb24cc'}));
    }
    if(path==='logout')return noContent();
    const profiles=fromStorage('profiles',fixtures);
    const avatars=fromStorage('avatars');
    const banned=fromStorage('banned');

    if(path==='bgau_session_is_active')return json(true);
    if(path==='bgau_site_owner_access')return json(id===admin.id);
    if(path==='bgau_personal_timetable_menu')return json([]);
    if(path==='bgau_has_schedule_layout_access')return json(false);
    if(path==='bgau_record_site_visit'||path==='bgau_heartbeat')return noContent();
    if(path==='bgau_visits_today')return json(58);
    if(path==='bgau_daily_traffic')return json({users:31,visits:58});
    if(path==='bgau_owner_visit_stats')return json({users:31,visits:58,hours:Array.from({length:24},(_,i)=>i>=8&&i<=20?(i*7)%11:0),people:[{name:'Тест Студент',email:student.email}]});
    if(path==='bgau_member_cards'){const {ids}=await request.json();return json(ids.map((user_id,i)=>({user_id,member_no:i+1,account_no:398522661+i,online:true})))}
    if(path==='bgau_groups')return json(seed.catalog.slice().sort((a,b)=>a.course-b.course||a.label.localeCompare(b.label)));
    if(path==='bgau_access_status')return json(access(id));
    if(path==='bgau_read_timetable')return access(id)==='ready'?json({schedule:seed.schedule,preferences:profiles[id]||null}):json({message:'Denied'},403);
    if(path==='bgau_my_profile')return json({profile:profiles[id]||null,role:role(id),banned:Boolean(banned[id]),nickname:profiles[id]?.nickname||'Участник 12345678'});
    if(path==='bgau_top_five')return json(banned[student.id]?[]:[{nickname:profiles[student.id].nickname}]);
    if(path==='bgau_save_profile'){
      const data=await request.json();
      store('profiles',{...profiles,[id]:data.p_profile});return noContent();
    }
    if(path==='bgau_get_avatar'){
      const {p_user_id}=await request.json();
      return json(avatars[p_user_id||id]||null);
    }
    if(path==='bgau_set_avatar'){
      store('avatars',{...avatars,[id]:(await request.json()).p_jpeg});return noContent();
    }
    if(path==='bgau_list_members'){
      const {p_search}=await request.json();
      return json([admin,student].filter(user=>!p_search||user.email.includes(p_search)||profiles[user.id]?.last_name.includes(p_search)).map(user=>({
        user_id:user.id,email:user.email,role:role(user.id),banned:Boolean(banned[user.id]),confirmed:true,
        group_label:profiles[user.id]?group.label:null,course:group.course,...profiles[user.id],
        has_avatar:!!avatars[user.id],today_visits:3,total_visits:21
      })));
    }
    if(path==='bgau_set_banned'){
      const {p_user_id,p_banned}=await request.json();
      store('banned',{...banned,[p_user_id]:p_banned});return noContent();
    }
    if(path==='bgau_assign_role'){
      const {p_user_id,p_role}=await request.json();
      store('roles',{...fromStorage('roles'),[p_user_id]:p_role});return noContent();
    }
    if(path==='bgau_roles')return json([{role:role(id)}]);
    if(path==='bgau_schedule_edits')return json([]);
    return json({message:'Unhandled mock request'},404);
  };
})();
