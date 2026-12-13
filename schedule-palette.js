const READY_THEMES=[
 {id:'graphite',names:['Графит · как сейчас','Graphite · default','Grafito · predeterminado','Graphite · par défaut','Grafite · padrão'],bg:'#171a1f',a:'#a8bdd8',indicator:'#ffb454'},
 {id:'agro',names:['Агро','Agro','Agro','Agro','Agro'],bg:'#f3f6f1',a:'#ffd23f',icon:'#14803c',lec:'#2754d7',prac:'#14803c',indicator:'#b34718'},
 {id:'cyber',names:['Кибер','Cyber','Ciber','Cyber','Cyber'],bg:'#0a0d1c',a:'#38e1ff',lec:'#7aa2ff',prac:'#c58bff',indicator:'#ffb454'},
 {id:'amoled',names:['AMOLED','AMOLED','AMOLED','AMOLED','AMOLED'],bg:'#000000',a:'#ff9f0a',lec:'#64d2ff',prac:'#30d158',indicator:'#64d2ff'},
 {id:'light',names:['Светлая','Light','Clara','Claire','Clara'],bg:'#ffffff',a:'#2563eb',lec:'#2563eb',prac:'#059669',indicator:'#b24b00'},
 {id:'tactical',names:['Тактическая','Tactical','Táctica','Tactique','Tática'],bg:'#0b0f0a',a:'#e8c21a',lec:'#e8c21a',prac:'#8fd321',indicator:'#f599ba'},
 {id:'sakura',names:['Сакура','Sakura','Sakura','Sakura','Sakura'],bg:'#190d20',a:'#ff7aa8',lec:'#ffb3cf',prac:'#c9a0ff',indicator:'#77dfc1'},
 {id:'royal',names:['Королевская','Royal','Real','Royale','Real'],bg:'#0e0c09',a:'#e5b83a',lec:'#f0d78a',prac:'#d98a2b',indicator:'#93b9ff'},
 {id:'matrix',names:['Матрица','Matrix','Matrix','Matrice','Matrix'],bg:'#020a04',a:'#00ff66',lec:'#6effa8',prac:'#20c060',indicator:'#ffb454'},
 {id:'ocean',names:['Океан','Ocean','Océano','Océan','Oceano'],bg:'#071b2d',a:'#61d9ef',lec:'#8cbaff',prac:'#6ce0c0',indicator:'#ffb96c',fresh:true},
 {id:'forest',names:['Лес','Forest','Bosque','Forêt','Floresta'],bg:'#10251f',a:'#9dd8af',lec:'#bbc9ff',prac:'#91d5a8',indicator:'#ffbb78',fresh:true},
 {id:'latte',names:['Латте','Latte','Latte','Latte','Latte'],bg:'#f4ece0',a:'#805837',lec:'#7258a5',prac:'#316d59',indicator:'#aa3853',fresh:true},
 {id:'sunset',names:['Закат','Sunset','Atardecer','Crépuscule','Pôr do sol'],bg:'#29182c',a:'#ffac82',lec:'#d9b5ff',prac:'#ffc59f',indicator:'#73e0cf',fresh:true}
];
const APPEARANCE_DEFAULTS={preset:'graphite',density:'comfortable',paletteSaturation:100,fontSize:100,background:'#171a1f',iconColor:'#a8bdd8',calendarColor:'#a8bdd8',indicatorSaturation:100,indicatorColor:'#ffb454',mode:'system',motion:true,glass:false,shadows:true,backgroundEffect:'none',effectIntensity:60,effectSpeed:100,effectMotion:'auto'};
const deviceTheme=window.matchMedia?.('(prefers-color-scheme: dark)');
function appearanceBackground(p){return p.mode==='custom'?p.background:(p.mode==='dark'||p.mode==='system'&&(deviceTheme?.matches??true))?'#171a1f':'#f3f4f6'}
function normalizeAppearance(value){
 const v=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 if(v.preset==='liquid')return normalizeAppearance({...v,preset:'graphite',mode:'system',background:APPEARANCE_DEFAULTS.background,iconColor:APPEARANCE_DEFAULTS.iconColor,calendarColor:APPEARANCE_DEFAULTS.calendarColor,indicatorColor:APPEARANCE_DEFAULTS.indicatorColor,glass:false});
 const color=(key)=>/^#[0-9a-f]{6}$/i.test(v[key]||'')?v[key].toLowerCase():APPEARANCE_DEFAULTS[key];
 const n=Number(v.fontSize),saturation=Number(v.indicatorSaturation),density=Number(v.effectIntensity),speed=Number(v.effectSpeed);
 return {preset:READY_THEMES.some(p=>p.id===v.preset)?v.preset:!v.background?'graphite':'custom',density:['comfortable','compact'].includes(v.density)?v.density:'comfortable',paletteSaturation:Number.isFinite(Number(v.paletteSaturation))?Math.max(0,Math.min(150,Math.round(Number(v.paletteSaturation)/10)*10)):100,effectSpeed:Number.isFinite(speed)?Math.max(50,Math.min(150,Math.round(speed/10)*10)):100,effectMotion:['auto','animated','still'].includes(v.effectMotion)?v.effectMotion:'auto',backgroundEffect:['none','snow','wheat','aurora','waves','stars'].includes(v.backgroundEffect)?v.backgroundEffect:'none',effectIntensity:Number.isFinite(density)?Math.max(20,Math.min(100,Math.round(density/10)*10)):60,fontSize:Number.isFinite(n)?Math.max(100,Math.min(130,Math.round(n/5)*5)):100,indicatorSaturation:Number.isFinite(saturation)?Math.max(0,Math.min(200,Math.round(saturation/10)*10)):100,background:color('background'),iconColor:color('iconColor'),calendarColor:color('calendarColor'),indicatorColor:color('indicatorColor'),mode:['system','light','dark','custom'].includes(v.mode)?v.mode:color('background')!==APPEARANCE_DEFAULTS.background?'custom':'system',...Object.fromEntries(['motion','glass','shadows'].map(key=>[key,typeof v[key]==='boolean'?v[key]:APPEARANCE_DEFAULTS[key]]))};
}
function rgbColor(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function mixColor(first,second,amount){return '#'+rgbColor(first).map((n,i)=>Math.round(n*(1-amount)+rgbColor(second)[i]*amount).toString(16).padStart(2,'0')).join('')}
function colorLuminance(hex){return rgbColor(hex).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0)}
function colorContrast(a,b){const x=colorLuminance(a),y=colorLuminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function contrastColor(color,background,minimum){
 if(colorContrast(color,background)>=minimum)return color;
 const target=colorContrast('#000000',background)>colorContrast('#ffffff',background)?'#000000':'#ffffff';
 for(let i=1;i<=100;i++){const result=mixColor(color,target,i/100);if(colorContrast(result,background)>=minimum)return result}
 return target;
}
function saturateIndicator(hex,percentage){
 const rgb=rgbColor(hex),gray=Math.round(rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722);
 return '#'+rgb.map(value=>Math.max(0,Math.min(255,Math.round(gray+(value-gray)*percentage/100))).toString(16).padStart(2,'0')).join('');
}
function indicatorForPalette(indicator,icon,bg,saturation){
 const adjusted=contrastColor(saturateIndicator(indicator,saturation),bg,3);
 // Keep a grey indicator at 0%. For near-identical accents, pick a visibly different marker.
 if(saturation===0||Math.hypot(...rgbColor(adjusted).map((v,i)=>v-rgbColor(icon)[i]))>=85)return adjusted;
 return ['#ffb454','#53c7a1','#ec81b3','#6cafff'].map(c=>contrastColor(c,bg,3)).sort((a,b)=>Math.hypot(...rgbColor(b).map((v,i)=>v-rgbColor(icon)[i]))-Math.hypot(...rgbColor(a).map((v,i)=>v-rgbColor(icon)[i])))[0];
}
function schedulePalette(p) {
 const bg=appearanceBackground(p);
 const light=colorContrast('#000000',bg)>colorContrast('#ffffff',bg),toward=light?'#000000':'#ffffff',ink=contrastColor(light?'#15181d':'#f5f6f8',bg,4.5);
 const safeSurface=amount=>{const c=mixColor(bg,toward,amount);return colorContrast(ink,c)>=4.5?c:bg};
 const preset=READY_THEMES.find(item=>item.id===p.preset&&item.id!=='graphite');
 const surface=p.preset==='amoled'?'#111111':safeSurface(.04),surface2=safeSurface(.085),accent=contrastColor(preset?saturateIndicator(preset.a,p.paletteSaturation):light?'#365e8b':'#a8bdd8',surface2,3);
 const calendarColor=saturateIndicator(p.calendarColor,p.paletteSaturation),iconBase=saturateIndicator(p.iconColor,p.paletteSaturation);
 const calendarSurface=mixColor(bg,calendarColor,light ? .12 : .16),calendarInk=contrastColor(ink,calendarSurface,4.5);
 const iconColor=contrastColor(iconBase,surface2,3),indicatorColor=indicatorForPalette(p.indicatorColor,iconColor,surface2,p.indicatorSaturation);
 const values={'--indicator-strength':String(.25+.75*p.indicatorSaturation/200),'--indicator-width':(3+3*p.indicatorSaturation/200)+'px','--indicator-color':indicatorColor,'--indicator-text':contrastColor(indicatorColor,surface,4.5),'--indicator-calendar':contrastColor(indicatorColor,calendarSurface,3),'--indicator-calendar-active':contrastColor(indicatorColor,calendarColor,3),'--calendar-bg':calendarSurface,'--calendar-text':calendarInk,'--calendar-border':contrastColor(mixColor(calendarColor,bg,.35),calendarSurface,1.5),'--calendar-active':calendarColor,'--calendar-active-text':contrastColor(light?'#15181d':'#f5f6f8',calendarColor,4.5),'--bg':bg,'--s':surface,'--s2':surface2,'--t':ink,'--m':contrastColor(mixColor(ink,bg,.27),surface2,4.5),'--l':mixColor(bg,toward,.22),'--a':accent,'--ao':colorContrast('#000000',accent)>colorContrast('#ffffff',accent)?'#000000':'#ffffff','--lec':contrastColor(preset?saturateIndicator(preset.lec||preset.a,p.paletteSaturation):light?'#365e8b':'#a8bdd8',surface2,3),'--prac':contrastColor(preset?saturateIndicator(preset.prac||preset.a,p.paletteSaturation):light?'#356d5e':'#a8c5ba',surface2,3),'--icon-color':iconColor,'--text-scale':String(p.fontSize/100)};
 return { light, values };
}
