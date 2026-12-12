(function () {
  'use strict';
  const status = document.getElementById('gateStatus');
  const cloud = window.bgauCloud;
  if (!cloud) {
    status.textContent = 'Для входа откройте опубликованный сайт через интернет.';
    return;
  }
  const { client } = cloud;
  let activeUser = null;
  let personalLoaded = false;
  let personalOwner = null;
  let teacherMode = false;

  function goToAccount(reason) {
    const url = new URL('./account.html',location.href);
    url.searchParams.set('next','schedule');
    if(new URLSearchParams(location.search).has('fromLogin'))url.searchParams.set('returned','1');
    if(new URLSearchParams(location.search).get('tomorrow')==='1')url.searchParams.set('tomorrow','1');
    if (reason) url.searchParams.set('reason',reason);
    location.replace(url.href);
  }

  function useProfilePreferences(user, preferences, groups) {
    if (!preferences || !Object.hasOwn(groups,preferences.group_key)) return;
    const {group_key,subgroup}=preferences;
    const signature=JSON.stringify([user.id,group_key,subgroup]);
    try {
      if (localStorage.getItem('bgau_profile_schedule_defaults')===signature) return;
      let previous;
      try { previous=JSON.parse(localStorage.getItem('bash_subgroup_prefs_v2')||'{}'); } catch { previous={}; }
      localStorage.setItem('bash_subgroup_prefs_v2',JSON.stringify({...previous,[group_key]:subgroup}));
      localStorage.setItem('bash_grp',group_key);
      localStorage.setItem('aip_sg',String(subgroup));
      localStorage.setItem('bgau_profile_schedule_defaults',signature);
    } catch { /* Browser storage is optional. */ }
  }

  function loadScript(path) {
    return new Promise((resolve,reject) => {
      const script=document.createElement('script');
      script.src=path;script.dataset.onlineFeature='';
      script.addEventListener('load',resolve,{once:true});
      script.addEventListener('error',reject,{once:true});
      document.body.append(script);
    });
  }

  function addPersonalGroup(schedule, sheet) {
    const key = 'personal_timetable';
    const weeks = Array.from({length:17}, (_, index) => index + 1);
    const unknownTeacher = schedule.teachers.length;
    schedule.teachers.push('');
    const rows = [];
    for (const [type, lessons] of Object.entries({common:sheet.common, odd:sheet.odd, even:sheet.even})) {
      const lessonWeeks = weeks.filter(n => type === 'common' || n % 2 === Number(type === 'odd'));
      for (const lesson of lessons) {
        let subject = schedule.subjects.indexOf(lesson.subject);
        if (subject === -1) subject = schedule.subjects.push(lesson.subject) - 1;
        rows.push([lesson.day, lesson.slot, Number(lesson.kind === 'Лекция'), subject, lesson.place,
          unknownTeacher, lessonWeeks.join(', '), lesson.subgroup, lessonWeeks, lesson.start, lesson.end, [], lesson.kind]);
      }
    }
    schedule.groups[key] = rows;
    schedule.labels[key] = sheet.label;
    schedule.infos[key] = {course:1, mode:'Очная'};
    schedule.personalGroup = key;
    return key;
  }

  function concealPersonal() {
    if (!personalLoaded) return;
    for (const id of ['appShell','footer','modal','onboard']) document.getElementById(id).hidden = true;
  }

  let wallpapers, wallpaperRevision=0;
  function clearWallpapers(){
    ++wallpaperRevision;
    wallpapers?.remove();
    wallpapers=null;
  }
  async function showWallpapers(userId){
    const revision=++wallpaperRevision;
    const {data,error}=await client.rpc('bgau_personal_wallpapers');
    if(error || !data?.length || activeUser!==userId || revision!==wallpaperRevision)return;
    const layer=document.createElement('div');
    layer.className='private-wallpaper';
    layer.setAttribute('aria-hidden','true');
    const photos=data.map(({jpeg},i)=>{
      const img=new Image();
      img.src='data:image/jpeg;base64,'+jpeg;
      img.alt='';
      img.style.setProperty('--delay',i*5+'s');
      layer.append(img);
      return img;
    });
    layer.style.setProperty('--cycle',photos.length*5+'s');
    document.body.prepend(layer);
    wallpapers=layer;
  }

  function concealWorkspace() {
    clearWallpapers();
    delete document.documentElement.dataset.privateLayout;
    concealPersonal();
    const teacher = document.getElementById('teacherWorkspace');
    if (teacher) teacher.hidden = true;
    if(window.bgauSandbox||window.bgauStudentPreview)document.getElementById('appShell').hidden=true;
  }

  async function mountTeacherWorkspace() {
    const response = await fetch('./teacher.html');
    if (!response.ok) throw new Error('Teacher workspace unavailable');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const header = page.querySelector('.site-header');
    const main = page.querySelector('main');
    const stylesheet = page.querySelector('link[rel=stylesheet]');
    const script = [...page.scripts].find(element => element.getAttribute('src')?.startsWith('./teacher.js'));
    if (!header || !main || !stylesheet || !script) throw new Error('Teacher workspace incomplete');
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = stylesheet.getAttribute('href');
    await new Promise((resolve,reject) => {
      style.onload = resolve;
      style.onerror = reject;
      document.head.append(style);
    });
    if (!activeUser) return;
    const workspace = document.createElement('div');
    workspace.id = 'teacherWorkspace';
    try { if(JSON.parse(localStorage.getItem('bash_appearance_v1'))?.motion===false)document.documentElement.dataset.motion='off'; } catch {}
    workspace.hidden = true;
    workspace.append(header,main);
    document.body.append(workspace);
    await loadScript(script.getAttribute('src'));
    if (!activeUser) return;
    document.title = page.title;
    workspace.hidden = false;
    document.getElementById('timetableGate').hidden = true;
  }

  async function showOwnAvatar(link, userId) {
    try {
      const {data,error}=await client.rpc('bgau_get_avatar');
      if(error || activeUser!==userId || !link?.isConnected) return;
      if(!data){link.querySelector("img")?.remove();return}
      const image=new Image();
      image.alt='';
      image.src='data:image/jpeg;base64,'+data.replace(/\s/gu,'');
      await image.decode();
      if(activeUser===userId){link.querySelector("img")?.remove();link.append(image)}
    } catch { /* The profile icon is available while the photo loads. */ }
  }

  const coffee=document.getElementById('coffeeMascot');
  const gate=document.getElementById('timetableGate');
  const showProgress=value=>gate.style.setProperty('--gate-progress',value);
  const coffeeShownAt=performance.now();
  try{document.documentElement.toggleAttribute('data-motion-override',localStorage.getItem('bgau_force_motion')==='1')}catch{}
  try{
    const motion=JSON.parse(localStorage.getItem('bash_appearance_v1'))?.motion!==false;
    coffee.dataset.motion=motion && (document.documentElement.hasAttribute('data-motion-override') || !matchMedia('(prefers-reduced-motion: reduce)').matches)?'on':'off';
  }catch{}

  const retry=document.getElementById('gateRetry');
  retry.addEventListener('click',()=>location.reload());

  async function startupRpc(name, args) {
    for(let attempt=0;;attempt++){
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),8000);
      try{
        const result=await client.rpc(name,args).abortSignal(controller.signal);
        const temporary=result.status===0||result.status>=500;
        if(!result.error||!temporary||attempt===1||!navigator.onLine)return result;
      }finally{clearTimeout(timer)}
    }
  }

  function revealTimetable(){
    gate.hidden=true;
    document.getElementById('appShell').hidden=false;
    document.getElementById('footer').hidden=false;
  }

  async function openOfflineTimetable(session){
    let snapshot;
    try{snapshot=JSON.parse(localStorage.getItem(cloud.offlineKey))}catch{}
    if(!snapshot?.schedule?.groups || snapshot.userId!==session.user.id)return false;
    activeUser=session.user.id;
    window.bgauTimetablePayload=snapshot.schedule;
    window.bgauOfflineTimetable=true;
    const banner=document.getElementById('modeBanner');
    banner.hidden=false;
    banner.querySelector('strong').textContent='Офлайн · сохранённое расписание';
    banner.querySelector('a').hidden=true;
    await loadScript('./timetable.js?v=2026-12-12.2');
    if(activeUser!==session.user.id)return false;
    revealTimetable();
    window.addEventListener('online',()=>location.reload(),{once:true});
    return true;
  }

  async function bootstrap() {
    let stage = 'аккаунт';
    try {
      const {data:{session},error:sessionError}=await client.auth.getSession();
      if(navigator.onLine===false){
        if(!sessionError&&session&&await openOfflineTimetable(session))return;
        stage='сохранённое расписание. Для первого входа или обновления сессии подключитесь к интернету';
        throw new Error('Offline timetable unavailable');
      }
      if(sessionError)throw sessionError;
      if(!session){goToAccount();return}
      const [{data:isActive},userRole]=await Promise.all([
        startupRpc('bgau_session_is_active'),cloud.readRole(session.user.id)
      ]);
      if(isActive===false){await client.auth.signOut({scope:'local'});goToAccount();return;}

      if(userRole==='teacher'){
        activeUser=session.user.id;
        teacherMode=true;
        await mountTeacherWorkspace();
        void showOwnAvatar(document.querySelector('#teacherWorkspace .account-shortcut'),session.user.id);
        return;
      }
      const {data:access,error:accessError}=await startupRpc('bgau_access_status');
      if(accessError)throw accessError;
      if(access!=='ready'){cloud.clearOfflineTimetable();goToAccount(access);return}
      showProgress(.42);
      stage = 'данные расписания';
      const [{data,error,status},{data:personal},cards,layoutAccess,ownerResult]=await Promise.all([
        startupRpc('bgau_read_timetable'),
        startupRpc('bgau_personal_timetable_menu'),
        startupRpc('bgau_member_cards',{ids:[session.user.id]}),
        startupRpc('bgau_has_schedule_layout_access'),
        userRole==='admin' ? startupRpc('bgau_site_owner_access') : null
      ]);
      const owner=ownerResult?.data===true;
      window.bgauCoffeePreview=owner;
      const entries = Array.isArray(personal) ? personal : [];
      const entry = entries.find(item => item.owner_id === session.user.id);
      if(error && (status===0 || status>=500) && await openOfflineTimetable(session))return;
      if(error)throw error;
      if(!data?.schedule?.groups)throw new Error('Timetable unavailable');
      activeUser=session.user.id;
      void showOwnAvatar(document.getElementById('accountShortcut'),session.user.id);
      useProfilePreferences(session.user,data.preferences,data.schedule.groups);
      try{
        localStorage.setItem(cloud.offlineKey,JSON.stringify({userId:session.user.id,schedule:data.schedule}));
      }catch{ /* Storage can be full or disabled. */ }
      if (entry) {
        const {data:sheet,error:sheetError}=await startupRpc('bgau_read_personal_timetable',{p_owner_id:entry.owner_id});
        if(activeUser!==session.user.id)return;
        if (!sheetError && sheet && Array.isArray(sheet.common) && Array.isArray(sheet.odd) && Array.isArray(sheet.even)) {
          const key=addPersonalGroup(data.schedule,sheet);
          personalLoaded=true;
          personalOwner=entry.owner_id;
          window.bgauInitialGroup=key;
        }
      }
      const params=new URLSearchParams(location.search);
      const preview=params.get('preview');
      const curatorGroup=cards.data?.[0]?.curator_group;
      if(curatorGroup && Object.hasOwn(data.schedule.groups,curatorGroup)){
        window.bgauCuratorGroup=curatorGroup;
        window.bgauInitialGroup=curatorGroup;
      }
      if(preview && preview!==data.schedule.personalGroup && userRole==='admin' && Object.hasOwn(data.schedule.groups,preview)){
        if(data.schedule.personalGroup)delete data.schedule.groups[data.schedule.personalGroup];
        window.bgauStudentPreview=true;
        window.bgauInitialGroup=preview;
        window.bgauPreviewSubgroup=[0,1,2].includes(Number(params.get('subgroup')))?Number(params.get('subgroup')):0;
        const banner=document.getElementById('modeBanner');
        banner.hidden=false;
        banner.querySelector('strong').textContent='Предпросмотр глазами студента';
      }
      if(activeUser!==session.user.id)return;
      if(params.get('sandbox')==='1' && owner && !window.bgauStudentPreview){
        const key='BGAU_SANDBOX';
        data.schedule.groups[key]=[];
        data.schedule.labels[key]='Тестовая группа';
        data.schedule.infos[key]={course:1,mode:'Очная'};
        window.bgauSandbox=key;
        window.bgauInitialGroup=key;
        const banner=document.getElementById('modeBanner');
        banner.hidden=false;
        banner.querySelector('strong').textContent='Тестовая группа · только для владельца сайта';
      }
      if(layoutAccess.data===true && activeUser===session.user.id){
        const stylesheet=document.createElement('link');
        stylesheet.rel='stylesheet';
        stylesheet.href='./private-layouts.css?v=2026-12-05.6';
        stylesheet.dataset.onlineFeature='';
        const loaded=await new Promise(resolve=>{
          stylesheet.onload=()=>resolve(true);
          stylesheet.onerror=()=>resolve(false);
          document.head.append(stylesheet);
        });
        if(loaded && activeUser===session.user.id)window.bgauPrivateLayoutKey='bgau_layout:'+session.user.id;
      }
      if(activeUser!==session.user.id)return;
      window.bgauTimetablePayload=data.schedule;
      showProgress(.76);
      stage = 'интерфейс расписания';
      await loadScript('./timetable.js?v=2026-12-12.2');
      if(!document.getElementById('appTitle').textContent)throw new Error('Timetable did not render');
      showProgress(1);
      cloud.showDailyTraffic(document.querySelector('#appShell .daily-traffic'));
      if(coffee.dataset.motion==='on'){
        const remaining=650-(performance.now()-coffeeShownAt);
        if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));
      }
      if(activeUser!==session.user.id)return;
      revealTimetable();
      if(personalLoaded && !window.bgauStudentPreview && !window.bgauSandbox)void showWallpapers(session.user.id).catch(()=>{});
      void loadScript('./schedule-cloud.js').catch(()=>{});
    } catch(error) {
      coffee.hidden=true;
      status.textContent='Не удалось загрузить '+stage+'. Попробуйте ещё раз.';
      retry.hidden=false;
      console.warn('Timetable startup failed',stage,error?.code || error?.name);
    }
  }

  async function checkAccess() {
    if(!activeUser||document.hidden||!navigator.onLine)return;
    try {
      const {data:isActive}=await client.rpc('bgau_session_is_active');
      if(isActive===false){await client.auth.signOut({scope:'local'});goToAccount();return;}
      const role=await cloud.readRole(activeUser);
      if(teacherMode!==(role==='teacher')){
        concealWorkspace();location.reload();return;
      }
      if(teacherMode)return;
      const {data,error}=await client.rpc('bgau_access_status');
      if(!error&&data!=='ready'){cloud.clearOfflineTimetable();concealWorkspace();goToAccount(data);return}
      if(personalLoaded){
        const {data:entries,error:menuError}=await client.rpc('bgau_personal_timetable_menu');
        if(!menuError&&!entries?.some(entry=>entry.owner_id===personalOwner)){
          concealWorkspace();location.replace('./');return;
        }
      }
    } catch { /* The displayed timetable was already delivered to an authorized account. */ }
  }

  client.auth.onAuthStateChange((event,session)=>{
    if(event==='SIGNED_OUT')coffee.hidden=true;
    if(activeUser&&(event==='SIGNED_OUT'||(session&&session.user.id!==activeUser))){activeUser=null;concealWorkspace();goToAccount()}
  });
  window.addEventListener('pagehide',concealWorkspace);
  window.addEventListener('pageshow',event=>{if(event.persisted&&(personalLoaded||teacherMode||window.bgauPrivateLayoutKey||window.bgauSandbox||window.bgauStudentPreview))location.reload()});
  function refreshAvatar(){
    if(activeUser && !document.hidden) void showOwnAvatar(document.querySelector(teacherMode?'#teacherWorkspace .account-shortcut':'#accountShortcut'),activeUser);
  }
  window.addEventListener('pageshow',event=>{if(event.persisted && !personalLoaded && !teacherMode) refreshAvatar()});
  document.addEventListener('visibilitychange',refreshAvatar);
  setInterval(()=>void checkAccess(),60000);
  document.addEventListener('visibilitychange',()=>void checkAccess());
  void bootstrap();
})();
