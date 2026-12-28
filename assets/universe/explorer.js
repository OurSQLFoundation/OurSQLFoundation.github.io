'use strict';
(()=>{
const projects=universeData.items;
const foundation=new Map(Object.entries(universeData.publications));
for(const {ids,item} of universeData.additional){
 for(const id of ids){
  const list=foundation.get(id)||[];
  if(!list.some(m=>m.path===item.path))foundation.set(id,[...list,item]);
 }
}
const byId=new Map(projects.map(p=>[p.id,p]));
for (const [product,profile] of [['percona-server-for-mysql','percona'],['proxysql','proxysql']]){
 const p=byId.get('software/'+product);
 if(p&&!p.logo)p.logo=byId.get('services/'+profile)?.logo||'';
}
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),icons={
 play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
 read:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
 feedback:'M21 13a4 4 0 0 1-4 4h-6l-6 4v-4a4 4 0 0 1-2-3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4zM8 10h.2M12 10h.2M16 10h.2',
 mic:'M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10a7 7 0 0 0 14 0M12 17v4M9 21h6',
 search:'M17 17l5 5 M10.5 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17',
 filter:'M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 Universe:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M5 11C-9 24 11 17 19 10C25 4 22 3 17 5',
 Landscape:'M3 4h4v16H3zM10 4h4v11h-4zM17 4h4v14h-4z',
 Directory:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17v.3',
 close:'M6 6l12 12M18 6L6 18',right:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
 git:'M9 22v-3c-4 1-4-2-6-2m12 5v-4c0-1-.3-1.6-1-2 4-.4 7-2 7-6a6 6 0 0 0-2-4c.3-1 .3-2 0-4-1 0-3 1-4 2a12 12 0 0 0-6 0C8 3 6 2 5 2c-.3 2-.3 3 0 4a6 6 0 0 0-2 4c0 4 3 5.6 7 6-.7.4-1 1-1 2v1'
};
function icon(k,s=18){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+icons[k]+'"/></svg>'}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const detail=$('#detail'),lists=$('#lists'),q=$('#query'),res=$('#results'),opts=$('#options'),canvas=$('#sky'),mobile=()=>innerWidth<=970,idx=new Map(projects.map(p=>[p.id,p]));
const narrowSearch=matchMedia('(max-width: 460px)');
function updatePlaceholder(){q.placeholder=narrowSearch.matches?'Search':'Search projects'}
narrowSearch.addEventListener('change',updatePlaceholder);
updatePlaceholder();
const types={all:'All',software:'Software',saas:'SaaS',services:'Services'},views=['Universe','Landscape','Directory'];
// Membership belongs to a company. Map only its representative profiles, never keyword matches.
const colors={
 'Founding Member':{style:'founding',ink:'#8ceafa',fill:'#0e283a',edge:'#327189'},
 'Gold Member':{style:'gold',ink:'#ffda86',fill:'#2b241c',edge:'#82622e'}
};
const members=Object.create(null),memberProfiles=new Map();
for (const {company,tier,profiles} of universeData.members) {
 if(!Object.hasOwn(colors,tier))continue;
 members[company]={tier,...colors[tier]};
 for(const id of profiles)memberProfiles.set(id,company);
}
function membershipBadge(p) {
 const m=p.member;
 if(!m)return '';
 const alt=esc(p.company+' · OurSQL Foundation '+m.tier);
 return '<span class="membership '+m.style+'" title="'+alt+'" aria-label="'+alt+'"><svg width="13" height="13" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0.6 10.1 5.65 15.6 6.1 11.4 9.7 12.7 15 8 12.12 3.3 15 4.6 9.7.4 6.1 5.9 5.65Z"/></svg>'+m.tier+'</span>';
}
const keys={type:'Resource type',membership:'Foundation membership',coverage:'From OurSQL Foundation',cat:'Category',compatibility:'Technology',deployment:'Deployment',pricing:'License / pricing','cloud-providers':'Cloud provider',delivery:'Service delivery',countries:'Geography'};
const fields=(p,k)=>k==='membership'?(p.member?[p.member.tier]:[]):k==='coverage'?(p.coverage.length?['Any publication',...p.coverage.map(m=>m.type)]:[]):k==='type'?[p.type]:k==='cat'?p.cat:p.facets[k]||[];
let previousCoverage;
let mode=0,view=0,sort='name',descending=false,limit=80,filters={},visible=[],current=null,trail=[],counter=0;
const core=['mysql-server','mariadb-server','percona-server-for-mysql','villagesql','tidb','vitess','oceanbase'].map(v=>idx.get('software/'+v));
const ps=idx.get('saas/planetscale'),vs=core[5];
if(!ps||core.some(p=>!p)){
 document.body.innerHTML='<main style="padding:2rem"><a href="../resources/">Browse the OurSQL catalog</a></main>';
 return;
}
const github={'software/vitess':'vitessio/vitess','software/mysql-server':'mysql/mysql-server','software/mariadb-server':'MariaDB/server','software/percona-server-for-mysql':'percona/percona-server','software/proxysql':'sysown/proxysql','software/clickhouse':'ClickHouse/ClickHouse'};
const names=['MySQL','MariaDB','Percona Server','VillageSQL','TiDB','Vitess','OceanBase'];
projects.forEach((p,i)=>{p.i=i;p.company=memberProfiles.get(p.id);p.member=members[p.company];p.coverage=foundation.get(p.id)||[];p.core=core.indexOf(p);p.title=names[p.core]||p.name;p.search=[p.name,p.desc,p.member?.tier,...p.coverage.map(m=>m.title),...p.cat,...Object.values(p.facets).flat(),p.type].join(' ').toLowerCase();p.mates=[]});
function pair(a,b,from,to){if(!a||!b)return;a.mates.push([b,from]);b.mates.push([a,to])}
pair(vs,ps,'Managed platform','Built on');pair(vs,idx.get('software/vitess-operator'),'Kubernetes operator','Deploys');pair(vs,idx.get('software/arewefastyet'),'Benchmarking','Benchmarks');pair(vs,core[0],'Scales','Scaling platform');
for(let i of [1,2,3,4,6])pair(core[0],core[i],i<=3?'MySQL family':'Compatible database',i<=3?'MySQL family':'MySQL compatibility');
for(let [n,i] of [['vsql-ai',3],['vsql-crypto',3],['vsql-mcp',3],['tidb-dashboard',4],['tidb-operator',4],['lefred-mariadb-plugins',1],['duckdb-mysql-extension',0],['proxysql',0]])pair(core[i],idx.get('software/'+n),'Related tool','Works with');
pair(ps,idx.get('software/planetscale-cli'),'Command line','Manages');pair(core[4],idx.get('saas/tidb-cloud'),'Managed platform','Based on');pair(core[2],idx.get('services/percona'),'Support','Supports');pair(idx.get('software/proxysql'),idx.get('services/proxysql'),'Support','Supports');
function badge(p,c=''){return '<span class="badge '+c+(p.logo?'':' empty')+'">'+(p.logo?'<img loading="lazy" src="'+esc(p.logo)+'" alt="">':icon('Universe',17))+'</span>'}
function row(p,sub=''){return '<button class="row" aria-current="'+(p===current)+'" data-p="'+p.i+'">'+badge(p)+'<span>'+esc(p.name)+membershipBadge(p)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+icon('right',14)+'</button>'}
function clickRow(e){let btn=e.target.closest('[data-p]');if(btn)select(projects[+btn.dataset.p],true)}
function fromFoundation(p){
 const base='';
 function item({type,title,path}){
   const video=type==='Webinar'||type==='Event recordings';
   const symbol=video?'play':type==='Interview'?'mic':'read';
   const label=type==='Webinar'?'Webinar · Recording':type;
   return '<a class="source-link '+symbol+'" target="_blank" rel="noopener" href="'+base+esc(path)+'"><span class="source-icon">'+icon(symbol,17)+'</span><span><small>'+esc(label)+'</small>'+esc(title)+'</span></a>';
 }
 const links=p.coverage.filter(m=>/^\/(blog|events|community)\//.test(m.path));
 if(filters.coverage)links.sort((a,b)=>Number(b.type===filters.coverage)-Number(a.type===filters.coverage));
 const more=links.length-2;
 const extra=more>0?'<details><summary>More from OurSQL ('+more+')</summary>'+links.slice(2).map(item).join('')+'</details>':'';
 return '<section class="foundation" aria-label="From OurSQL Foundation"><h3>From OurSQL Foundation</h3>'+
 links.slice(0,2).map(item).join('')+extra+
 '<a class="feedback" target="_blank" rel="noopener" href="'+esc(p.profile)+'#giscus-mount">'+icon('feedback',17)+'Community feedback</a></section>';
}
function showDetail(){
 const fragment=current?'#project='+current.id:'';
 if(location.hash!==fragment)history.replaceState(null,'',location.pathname+location.search+fragment);
 detail.hidden=!current;if(!current)return;let p=current;
 let mates=p.mates.slice(),category=mates.length?'Connected projects':'Same category';
 if(!mates.length)mates=projects.filter(x=>x!==p&&x.cat.includes(p.cat[0])).sort((a,b)=>Number(!!b.logo)-Number(!!a.logo)||a.name.localeCompare(b.name)).slice(0,4).map(x=>[x,types[x.type]]);
 let logo=p.core>=0?'<div class="sphere"><img alt="" src="body'+p.core+'.webp"></div>'+badge(p):badge(p,'full');
 let git=(p.github||github[p.id]||'').replace(/^https?:\/\/github\.com\//,'').replace(/\/$/,'');
 let link=p.link;
 if(!/^[a-zA-Z0-9._-]+\/[a-zA-Z0-9._-]+$/.test(git)||link.includes('github.com/'))git='';
 let tags=[...new Set([...(p.facets.pricing||[]),...p.cat.slice(-1),...(p.facets.deployment||[]),...(p.facets.compatibility||[]),...Object.values(p.facets).flat()])].filter(t=>!p.member||t!=='Foundation Member').slice(0,5);
 let stars=Array.from({length:95},(_,i)=>'<circle cx="'+(i*i*31%397)+'" cy="'+(i*113%199)+'" r="'+(.3+(i%7)*.11)+'" fill="#accfff"/>').join('');
 detail.innerHTML='<button class="close" title="Close details">'+icon('close')+'</button>'+(trail.length?'<button class="prev" title="Previous project">'+icon('back')+'</button>':'')+
 '<div class="hero"><svg class="spark" viewBox="0 0 400 200">'+stars+'</svg>'+logo+'</div><div class="group"><i class="dot '+p.type+'"></i>'+({software:'Software & Tools',saas:'SaaS & Cloud',services:'Professional Services'})[p.type]+'</div><h1>'+esc(p.name)+'</h1>'+membershipBadge(p)+'<p>'+esc(p.desc)+'</p><div class="chipset">'+tags.map(t=>'<span class="chip">'+esc(t)+'</span>').join('')+'</div><div class="actions">'+
 (/^https?:/.test(link)?'<a target="_blank" rel="noopener" href="'+esc(link)+'">'+(link.includes('github.com/')?icon('git')+'GitHub':icon('web')+'Website')+'</a>':'')+(git?'<a target="_blank" rel="noopener" href="https://github.com/'+git+'">'+icon('git')+'GitHub</a>':'')+'</div>'+fromFoundation(p)+'<div class="related"><h3>'+category+'</h3>'+mates.slice(0,4).map(([m,t])=>row(m,t)).join('')+'</div><a class="primary" target="_blank" rel="noopener" href="'+esc(p.profile)+'">View OurSQL profile</a>'+(view?'<button class="box" id="locate">Show on map</button>':'');
 detail.scrollTop=0;$('#detail .close').onclick=()=>select(null);if($('.prev'))$('.prev').onclick=()=>select(trail.pop(),true,true);if(view)$('#locate').onclick=()=>{setView(0);focusOn(p)};
}
// Starter: use a finite set of event names. No custom properties or search text.
const projectGoals=new Map([
 ['services/percona','Percona'],
 ['software/percona-server-for-mysql','Percona Server for MySQL'],
 ['software/villagesql','VillageSQL'],
 ['saas/planetscale','PlanetScale'],
 ['software/mysql-server','MySQL Server'],
 ['software/mariadb-server','MariaDB Server'],
 ['software/tidb','TiDB'],
 ['software/vitess','Vitess'],
 ['software/oceanbase','OceanBase'],
 ['software/proxysql','ProxySQL'],
 ['software/mysql-shell','MySQL Shell'],
 ['software/galera-cluster','Galera Cluster'],
 ['software/percona-xtradb-cluster','Percona XtraDB Cluster'],
 ['software/percona-xtrabackup','Percona XtraBackup'],
 ['software/percona-monitoring-and-management','Percona Monitoring and Management'],
 ['software/mydumper','MyDumper'],
 ['saas/amazon-aurora-mysql','Amazon Aurora MySQL'],
 ['saas/aws-rds-mysql','Amazon RDS for MySQL'],
 ['saas/google-cloud-sql-mysql','Google Cloud SQL for MySQL'],
 ['saas/mysql-heatwave','MySQL HeatWave']
]);
function trackUniverse(action){
 if(typeof window.plausible==='function')window.plausible('Universe '+action);
}
function filterGoal(key,value){
 if(!value)return 'Cleared';
 if(key==='type'&&Object.hasOwn(types,value))return types[value];
 if(key==='membership'&&['Gold Member','Founding Member'].includes(value))return value;
 return 'Other';
}
function select(p,fly=false,back=false,track=true){
 if(track&&p&&p!==current)trackUniverse('Project '+(projectGoals.get(p.id)||'Other'));
 hidePop();if(p&&p!==current&&current&&!back)trail.push(current);if(!p)trail=[];
 current=p;if(p&&!p.on){filters={};q.value='';apply()}
 showDetail();if(view){$$('[aria-current]').forEach(x=>x.setAttribute('aria-current',projects[x.dataset.p]===p));return}
 resize();if(p&&fly)focusOn(p);else redraw()
}
function active(){for(let b of $$('#tabs button'))b.classList.toggle('active',+b.dataset.v===view);for(let b of $$('#mode button'))b.classList.toggle('active',+b.dataset.mode===mode);for(let b of $$('#types button'))b.classList.toggle('active',b.dataset.t===(filters.type||'all'))}
function setView(i,track=true){
 if(track&&view!==i)trackUniverse('View '+(i===0?'Map':views[i]));
 view=i;$('#space').hidden=!!i;lists.hidden=!i;active();if(mobile()&&i)current=null;showDetail();if(i)renderList();else{resize();redraw()}}
function apply(){
 const words=q.value.trim().toLowerCase().split(/\s+/);
 visible=projects.filter(p=>p.on=Object.entries(filters).every(([k,v])=>fields(p,k).includes(v))&&words.every(w=>p.search.includes(w)));
 if(current&&!current.on){current=null;trail=[];showDetail()}
 if(previousCoverage!==filters.coverage&&current)showDetail();
 previousCoverage=filters.coverage;
 let count=Object.keys(filters).length;$('#num').textContent=count||'';
 $('#counter').innerHTML='<b>'+visible.length.toLocaleString('en-US')+'</b> projects'+(count||q.value?' <button id="clear" title="Clear filters">'+icon('close',13)+'</button>':'');
 if($('#clear'))$('#clear').onclick=resetFilters;
 active();limit=80;if(view)renderList();else redraw()
}
function resetFilters(){
 if(Object.keys(filters).length)trackUniverse('Filter Cleared');
 filters={};q.value='';hidePop();apply();if(!view)home()}
function changeFilter(key,value){
 if((filters[key]||'')===value)return;
 if(value)filters[key]=value;else delete filters[key];
 trackUniverse('Filter '+filterGoal(key,value));
}
function filterType(t){changeFilter('type',t==='all'?'':t);apply();if(!view)fitAll()}
function openOpts(){
 if(!opts.hidden)return hidePop();res.hidden=true;
 opts.innerHTML='<div class="heading"><strong>Filters</strong><button id="reset">Clear all</button></div>'+Object.entries(keys).map(([k,label])=>'<label>'+label+'<select data-key="'+k+'"><option value="">All</option>'+[...new Set(projects.flatMap(p=>fields(p,k)))].sort().map(v=>'<option value="'+esc(v)+'" '+(filters[k]===v?'selected':'')+'>'+esc(k==='type'?types[v]:v)+'</option>').join('')+'</select></label>').join('')+'<button class="primary" id="done">Show '+visible.length+' projects</button>';
 opts.hidden=false;$('#reset').onclick=resetFilters;$('#done').onclick=()=>{hidePop();if(!view)fitAll()};
 opts.onchange=e=>{changeFilter(e.target.dataset.key,e.target.value);apply();$('#done').textContent='Show '+visible.length+' projects'}
}
function hidePop(){opts.hidden=res.hidden=true}
function matches(){
 let t=q.value.trim().toLowerCase();return visible.slice().sort((a,b)=>Number(b.name.toLowerCase().startsWith(t))-Number(a.name.toLowerCase().startsWith(t))||a.name.length-b.name.length)
}
function search(){apply();opts.hidden=true;res.hidden=!q.value;if(res.hidden)return;
 res.innerHTML='<div class="heading"><small>'+visible.length+' results</small><button id="allFound">View in directory</button></div>'+matches().slice(0,7).map(p=>row(p,types[p.type]+' · '+p.cat[0])).join('')+(visible.length?'':'<p>No matching projects. Try a shorter search or clear filters.</p>');
 $('#allFound').onclick=()=>{hidePop();setView(2)}
}
function chooseSearch(e){const btn=e.target.closest('[data-p]');if(!btn)return;let p=projects[+btn.dataset.p];q.value='';apply();q.blur();select(p,true)}
function renderList(){
 const sorted=visible.slice().sort((a,b)=>(descending?-1:1)*String(a[sort]).localeCompare(String(b[sort]))),groups={};
 const headings={name:'Name',type:'Type',cat:'Category'};
 const top='<div class="heading"><h2>'+views[view]+' <small>'+sorted.length+' projects</small></h2><select id="sort" aria-label="Sort projects">'+Object.entries(headings).flatMap(([k,n])=>[0,1].map(d=>'<option value="'+k+d+'" '+(sort===k&&descending===!!d?'selected':'')+'>'+n+(d?' · Z–A':' · A–Z')+'</option>')).join('')+'</select><button id="resetList">Clear filters</button></div>';
 let html='';if(view===1){
 for(let p of sorted)(groups[p.cat[0]]??=[]).push(p);
 html='<div id="columns">'+Object.keys(groups).sort((a,b)=>(sort==='cat'&&descending?-1:1)*a.localeCompare(b)).map(k=>'<div class="column"><h3>'+esc(k)+' <small>'+groups[k].length+'</small></h3><div class="scroll">'+groups[k].map(p=>row(p,types[p.type])).join('')+'</div></div>').join('')+'</div>'
 }else html='<table><thead><tr><th>Project</th><th>Type</th><th>Category</th><th>Technology</th></tr></thead><tbody>'+sorted.slice(0,limit).map(p=>'<tr data-p="'+p.i+'"><td>'+row(p)+'</td><td>'+types[p.type]+'</td><td>'+esc(p.cat[0])+'</td><td>'+esc((p.facets.compatibility||[]).join(', ')||'—')+'</td></tr>').join('')+'</tbody></table>'+(limit<sorted.length?'<button id="more" class="box">Load more</button>':'');
 let scroll=lists.scrollTop;lists.innerHTML=top+(sorted.length?html:'<p>No projects match these filters.</p>');lists.scrollTop=limit>80?scroll:0;
 $('#resetList').onclick=resetFilters;$('#sort').onchange=e=>{sort=e.target.value.slice(0,-1);descending=e.target.value.endsWith('1');renderList()};if($('#more'))$('#more').onclick=()=>{limit+=100;renderList()}
}
$$('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon));
$('#tabs').insertAdjacentHTML('afterbegin',views.map((v,i)=>'<button data-v="'+i+'">'+icon(v,17)+v+'</button>').join(''));
$('#types').innerHTML=Object.entries(types).map(([t,n])=>'<button data-t="'+t+'">'+(t==='all'?'':'<i class="dot '+t+'"></i>')+n+'</button>').join('');
$$('[data-v]').forEach(b=>b.onclick=()=>setView(+b.dataset.v));
$$('[data-t]').forEach(b=>b.onclick=()=>filterType(b.dataset.t));
$$('[data-mode]').forEach(b=>b.onclick=()=>{
 const next=+b.dataset.mode;
 if(next!==mode)trackUniverse(next===1?'Mode Function':'Mode Technology');
 mode=next;active();layout();home()
});
q.oninput=search;q.onfocus=()=>{if(q.value)search()};res.onclick=chooseSearch;opts.hidden=true;
q.onkeydown=e=>{if(e.key==='Enter'&&visible.length){let p=matches()[0];q.value='';apply();q.blur();select(p,true)}if(e.key==='ArrowDown'){e.preventDefault();res.querySelector('.row')?.focus()}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#tools,.popover'))hidePop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#guide').open){if(!res.hidden||!opts.hidden||document.activeElement===q){hidePop();q.blur()}else select(null)}}else if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}});
detail.onclick=lists.onclick=clickRow;$('#filter').onclick=openOpts;$('#help').onclick=()=>$('#guide').showModal();$('#guide button').onclick=()=>$('#guide').close();
$('#brand').onclick=()=>{mode=0;layout();select(null);setView(0,false);resetFilters()};

'use strict';
const ctx=canvas.getContext('2d'),tau=Math.PI*2;
let W,H,dpr,base=1,cx=0,cy=0,zoom=1,token=0,queued=false,hits=[],hot=null,seed=409;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=(x,y)=>Math.hypot(x,y);
const starDust=Array.from({length:1850},()=>[rnd(),rnd(),rnd(),rnd()]),pics={};
function image(path){if(!pics[path]){let im=new Image;im.onload=redraw;im.src=path;pics[path]=im}return pics[path].naturalWidth?pics[path]:null}
for(let n of [0,1,2,3,4,5,6,7,9])image('body'+n+'.webp');
const palette=['#67dbff','#67baff','#ffb976','#5bead2','#ae94ff','#68c9ff','#f2a890','#a6b0ff'];
const planets=[[0,0,66],[-190,-106,33],[134,-146,35],[-256,62,27],[269,-5,30],[87,142,38],[-125,174,21]];
const clusters=[
 ['Monitoring',-366,-206,124,62,'#67d9f4'],['Backup & recovery',344,-224,114,56,'#9b9bff'],
 ['Proxies',-439,-14,71,47,'#76e2c3'],['Development',394,166,110,73,'#83bdff'],
 ['Analytics',-352,214,129,71,'#b096ff'],['Databases',-49,-267,94,34,'#88bdff'],
 ['Cloud databases',558,-81,92,68,'#64c3ff'],['Infrastructure',735,165,155,100,'#b597ed'],
 ['Database management',-707,-15,137,123,'#86ceff'],['Security',-660,309,94,55,'#a5e5d1'],
 ['AI tools',-696,-287,76,51,'#e0b0ff'],['Migration',-418,-465,149,71,'#d198ff'],
 ['Replication & HA',117,-486,161,70,'#99b6ff'],['Benchmarking',595,-430,120,59,'#90e3da'],
 ['Services',-171,432,120,72,'#f9b37b'],['Scaling',103,471,91,60,'#a3bcff'],['Developer platforms',394,411,93,61,'#94d4ff']
].map(([label,x,y,rx,ry,c],i)=>({label,x,y,rx,ry,c,i,pts:[]}));
let units=[];
function task(p){let k=p.cat[0];return p.type==='services'?14:/Monitoring/.test(k)?0:/Backup/.test(k)?1:/Proxies/.test(k)?2:/Connectors/.test(k)?3:/Warehouse/.test(k)?4:/Database Software/.test(k)?5:/Managed Databases/.test(k)?6:/DevOps/.test(k)?7:/Database Management/.test(k)?8:/Security/.test(k)?9:/AI &/.test(k)?10:/Migration/.test(k)?11:/Replication/.test(k)?12:/Testing/.test(k)?13:/Sharding/.test(k)?15:16}
function layout(){
 seed=15;units=[];clusters.forEach(g=>{g.pts=[];if(mode){let k=g.i===5?0:g.i===4?1:(g.i<4?g.i+2:g.i);let col=(k%4)-1.5,row=Math.floor(k/4)-1.5;g.fx=col*370;g.fy=row*240;if(k===16){g.fy=590;g.fx=0};g.fx-=row*28}else{g.fx=g.x;g.fy=g.y}});
 for(let p of projects){
 p.planet=!mode&&p.core>=0;p.ball=p.planet||!mode&&p===ps;p.r=0;
 if(p.ball){[p.x,p.y,p.r]=p===ps?[215,202,13]:planets[p.core];p.col=palette[p.core]||palette[7];p.region=null;continue}
 const tags=p.facets.compatibility||[];let c=task(p);
 let a=mode?0:/villageSQL/i.test(p.name)?3:/vitess|planetscale/i.test(p.name)?5:/tidb/i.test(p.name)?4:/mariadb/i.test(p.name)?1:/percona/i.test(p.name)?2:/oceanbase/i.test(p.name)?6:tags.length===1?Math.max(0,names.indexOf(tags[0])):0;
 if(a&&c!==4){
 if(!units[a]){let [x,y,r]=planets[a];units[a]={x,y,fx:x,fy:y,rx:r+52,ry:r+28,c:palette[a],pts:[],i:20+a}}
 p.region=units[a];
 }else p.region=clusters[c];p.region.pts.push(p);p.col=p.region.c
 }
 for(let g of clusters.concat(units.filter(Boolean))){
 const N=g.pts.length;g.pts.forEach((p,j)=>{
 let a=j*2.39996323,r=Math.sqrt((j+.56)/N)*(.91+.14*rnd()),xx,yy;
 if(g.i>=20){r=.61+r*.49}
 if(g.i===4){a=r*6.4+j%3*tau/3+.21*rnd()}
 xx=Math.cos(a)*r*g.rx;yy=Math.sin(a)*r*g.ry;
 let slant=g.i>=20?-.12:g.i===4?.27:g.i%2?.13:-.21;
 p.x=g.fx+xx;p.y=g.fy+yy+slant*xx;
 if(g.i>=20&&Math.abs(p.x-g.fx)<51&&p.y>g.fy)p.y+=23;
 p.mag=.9+rnd()*1.25;p.rank=rnd();
 })
 }
}
function resize(){if(view)return;let r=canvas.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;dpr=Math.min(devicePixelRatio,2);canvas.width=W*dpr;canvas.height=H*dpr;base=Math.min(W/1040,(H-91)/590);if(W<660)base=Math.min(W/735,(H-125)/510);redraw()}
function redraw(){if(queued||view)return;queued=true;requestAnimationFrame(()=>{queued=false;if(!view&&W)draw()})}
function go(x,y,z,ms=530){
 let id=++token,t0=performance.now(),a=cx,b=cy,sz=zoom;z=clamp(z,.29,32);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)ms=0;
 function step(t){if(id!==token)return;let k=ms?clamp((t-t0)/ms,0,1):1;k=k*k*(3-2*k);
 cx=a+(x-a)*k;cy=b+(y-b)*k;zoom=sz+(z-sz)*k;redraw();if(k<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)
}
function home(){if(mode)fitAll();else go(0,0,1)}
function fitAll(){
 if(!visible.length)return go(0,0,1);
 let a=visible.map(p=>p.x),b=visible.map(p=>p.y),l=Math.min(...a),r=Math.max(...a),t=Math.min(...b),u=Math.max(...b);
 go((r+l)/2,(t+u)/2,Math.min((W-70)/(r-l+120),(H-190)/(u-t+145))/base);
}
function focusOn(p){
 if(view)return;
 let z=p.ball?Math.max(1.8/base,Math.min(zoom,2.4)):Math.min(26,Math.max(9,8/base));go(p.x,p.y+(innerWidth<=760&&detail.offsetHeight?Math.min(H*.25,detail.offsetHeight/2)/(z*base):0),z)
}
function changeZoom(f,x=W/2,y=H/2,smooth=false){
 let z=clamp(zoom*f,.29,32),xx=cx+(x-W/2)*(1/zoom-1/z)/base,yy=cy+(y-H/2)*(1/zoom-1/z)/base;
 if(smooth)go(xx,yy,z,260);else{token++;zoom=z;cx=xx;cy=yy;redraw()}
}
function dot(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=col;ctx.fill()}
function ellipse(x,y,rx,ry,rot,color,width=1,start=0,end=tau){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,start,end);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
function halo(x,y,r,c,a){let l=ctx.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c+a);l.addColorStop(.45,c+Math.round(parseInt(a,16)*.34).toString(16).padStart(2,'0'));l.addColorStop(1,c+'00');ctx.fillStyle=l;ctx.fillRect(x-r,y-r,r*2,r*2)}
function path(x,y,u,v,col,w=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke()}
function label(s,x,y,size,c='#eff4ff',weight=570){
 ctx.font=weight+' '+size+'px Inter, sans-serif';ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#030718';ctx.shadowBlur=c==='#07172c'?0:6;ctx.fillText(s,x,y);ctx.shadowBlur=0
}
function pill(x,y,w,h,fill,border){ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=border;ctx.lineWidth=1;ctx.stroke()}
function drawMembership(p,x,y){
 const m=p.member;
 ctx.save();
 ctx.font='620 12px Inter, sans-serif';
 const w=Math.ceil(ctx.measureText(m.tier).width)+35;
 pill(x,y,w,21,m.fill,m.edge);
 ctx.beginPath();
 for(let i=0;i<10;i++){
   const a=i*Math.PI/5-Math.PI/2,r=i%2?2.65:5.9;
   ctx.lineTo(x-w/2+13+Math.cos(a)*r,y+Math.sin(a)*r);
 }
 ctx.closePath();ctx.fillStyle=m.ink;ctx.fill();
 label(m.tier,x+8,y+.5,12,m.ink,620);
 ctx.restore();return w;
}
function logo(p,x,y,r){let im=p.logo?image(p.logo):null;if(!im)return false;ctx.save();dot(x,y,r,'#ffffff');ctx.clip();ctx.drawImage(im,x-r*.8,y-r*.8,r*1.6,r*1.6);ctx.restore();return true}
function point(p,x,y,r,c){
 if(p.type==='software')dot(x,y,r,c);
 else{ctx.beginPath();let n=p.type==='saas'?4:3;for(let i=0;i<n;i++){let a=tau*i/n;ctx.lineTo(x+Math.sin(a)*r*1.44,y-Math.cos(a)*r*1.44)}ctx.closePath();ctx.fillStyle=c;ctx.fill()}
}
function bg(s){
 ctx.fillStyle='#070d1d';ctx.fillRect(0,0,W,H);let neb=image('body9.webp');
 if(neb){let rw=Math.max(W*1.2,H*1.6);ctx.drawImage(neb,(W-rw)/2-Math.tanh(cx/650)*W*.08,(H-rw*.69)/2-Math.tanh(cy/560)*H*.07,rw,rw*.69)}
 for(let [a,b,r,t] of starDust){let x=((a*W-cx*(.05+t*.08))%W+W)%W,y=((b*H-cy*(.05+t*.08))%H+H)%H;ctx.fillStyle='rgba(190,210,255,'+(.10+.43*t)+')';ctx.fillRect(x,y,.4+r*r,.4+r*r)}
 let gap=96*s;while(gap<55)gap*=2;while(gap>145)gap/=2;
 for(let x=(W/2-cx*s)%gap;x<W;x+=gap){path(x,0,x,H,'#a2bbff0d');for(let y=(H/2-cy*s)%gap;y<H;y+=gap){path(x-2,y,x+2,y,'#b1ceff31');path(x,y-2,x,y+2,'#b1ceff31')}}
 for(let y=(H/2-cy*s)%gap;y<H;y+=gap)path(0,y,W,y,'#a2bbff0d');
}
function galaxy(x,y,s){
 if(s>5)return;ctx.save();ctx.translate(x,y);ctx.rotate(.31);ctx.scale(1,.51);ctx.globalAlpha=Math.min(1,2/s);halo(0,0,160*s,'#775ad9','50');halo(0,0,62*s,'#b197ff','c0');
 for(let i=0;i<1300;i++){let [u,v,r,t]=starDust[i],rad=u*117*s,a=6.4*u+i%3*tau/3+(v-.5)*(.6+u*.36);dot(Math.cos(a)*rad,Math.sin(a)*rad,Math.max(.4,(.5+t*1.4)*s),i%2?'#b089ff44':'#e0b6ff4a')}
 halo(0,0,24*s,'#ffeaff','ed');ctx.restore()
}
function draw(){
 const s=base*zoom,X=x=>(x-cx)*s+W/2,Y=y=>(y-cy)*s+H/2;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;bg(s);hits=[];let occupied=[],labels=[];
 $('#scale').textContent=Math.round(zoom*100)+'%';
 function room(x,y,w,h,force=false){let a=[x-w/2-3,y-h/2-3,x+w/2+3,y+h/2+3];if(!force&&occupied.some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]))return false;occupied.push(a);return true}
 if(!mode){
 for(let [r,h] of [[152,100],[222,131],[278,169],[329,211],[389,255]]){
 ellipse(X(0),Y(0),r*s,h*s,-.15,'#99bfff30',.85)
 }
 for(let i=0;i<120;i++){let a=i*tau/120;path(X(Math.cos(a)*332),Y(Math.sin(a)*332),X(Math.cos(a)*(i%5?334:338)),Y(Math.sin(a)*(i%5?334:338)),'#9fc9f52d')}
 }
 for(let g of clusters){
 let u=X(g.fx),v=Y(g.fy),r=g.rx*s;if(u+r<-80||u-r>W+80||v-g.ry*s>H+70||v+g.ry*s<-100)continue;
 let count=g.pts.reduce((a,p)=>a+p.on,0);if(!count)continue;
 if(g.i===4)galaxy(u,v,s);else if(s<4){ctx.save();ctx.translate(u,v);ctx.rotate(g.i%2?.13:-.21);ctx.scale(1,.65);halo(0,0,r*1.6,g.c,'29');ctx.restore()}
 if(s<5){let y=v+(g.ry+12)*s+9,txt=g.label.toUpperCase();let fs=clamp(12.4*Math.sqrt(s),10,14);
 if(!mode&&g.i===5)y=v-g.ry*s-16;if(!mode&&v+g.ry*s<12)continue; if(mode&&g.i===16)y=v+g.ry*s+14;
 ctx.letterSpacing='1.5px';ctx.font='610 '+fs+'px Inter';let w=ctx.measureText(txt).width+14;
 // Place a label above its cluster if the mobile zoom controls cover it.
 if(innerWidth<=760&&u-w/2<210&&y>H-130&&y<H-63)y=v-g.ry*s-16;
 if(u>w/2&&u<W-w/2&&y>12&&y<H-14&&!(y<78&&(u<245||u>W-173))&&!(y>H-76&&u<W-43)&&room(u,y,w,20)){
 if(hot===g)pill(u,y,w+12,27,'#122747ed',g.c);
 label(txt,u,y,fs,hot===g?'#fff':g.c,620);hits.push({x:u,y,w:w/2+7,h:14,obj:g});
 }ctx.letterSpacing='0px'}
 }
 if(current?.on){
 for(let [o] of current.mates){
 if(!o.on||current===vs&&o!==ps&&s<2)continue;
 let x=X(current.x),y=Y(current.y),u=X(o.x),v=Y(o.y);if(dist(x-u,y-v)>W*1.45)continue;
 ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2,(y+v)/2+Math.min(50,dist(x-u,y-v)*.26),u,v);ctx.strokeStyle='#6adcff99';ctx.lineWidth=1.2;ctx.stroke()
 }}
 let tiny=[];
 for(let p of projects){
 if(p.ball)continue;let x=X(p.x),y=Y(p.y);if(x< -12||x>W+12||y< -12||y>H+12)continue;
 if(!p.on){dot(x,y,1,'#69789455');continue}
 let special=p===current||p===hot,r=clamp(p.mag*Math.sqrt(s)*1.13,1.15,7);
 if(s<2.5&&p.rank>.82&&!mode&&p.region.i<20){
 let n=p.region.pts.indexOf(p),b=p.region.pts[n-5];if(b?.on&&dist(p.x-b.x,p.y-b.y)<45)path(x,y,X(b.x),Y(b.y),p.col+'59',.8)}
 if(r>1.8||p.rank>.7)halo(x,y,r*4.8,p.col,'55');
 const color=p.type==='saas'?'#61e4fc':p.type==='services'?'#ffc38c':p.rank>.82?'#effdff':p.col;
 if(special)ellipse(x,y,r+6,r+6,0,'#70e1ff',1.8);
 point(p,x,y,r,color);
 if(p.rank>.91&&s<3){path(x-r*3,y,x+r*3,y,'#eefaff98',.7);path(x,y-r*3,x,y+r*3,'#eefaff98',.7)}
 if(s>2.3||special)tiny.push({p,x,y,r,special});hits.push({obj:p,x,y,r:Math.max(r+2,5)})}
 for(let p of [...core,ps]){
 if(!p.ball)continue;let x=X(p.x),y=Y(p.y),r=Math.min(p.r*s,140),id=p===ps?7:p.core;
 if(x<-r*2||x>W+2*r||y<-r*2||y>H+2*r)continue;
 let special=p===current||hot===p,c=p.col;ctx.globalAlpha=p.on?1:.12;
 halo(x,y,r*(id?2.15:2.55),c,id?'50':'b5');
 if(!id){for(let [u,v,t] of starDust.slice(0,275)){let a=u*tau;path(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,x+Math.cos(a)*r*(1.02+v*v*.32),y+Math.sin(a)*r*(1.02+v*v*.32),'#8eeaff24',t*2)}halo(x,y,r*1.43,c,'bf')}
 let pic=image('body'+id+'.webp');
 if(id===2)for(let k=0;k<8;k++)ellipse(x,y,r*(1.4+k*.06),r*(.3+k*.012),-.36,'#ffcb9990',r*.022);
 ctx.save();ctx.translate(x,y);ctx.rotate([0,.31,-.36,-.28,.6,-.38,.22,.33][id]);if(pic)ctx.drawImage(pic,-r,-r,r*2,r*2);else dot(0,0,r,c);ctx.restore();
 ellipse(x,y,r,r,0,id?c+'aa':'#aaf4ff',id?1:2);
 if(id===2)for(let k=0;k<8;k++)ellipse(x,y,r*(1.4+k*.06),r*(.3+k*.012),-.36,'#ffdcacb0',r*.024,0,Math.PI);
 if(special){ellipse(x,y,r+6,r+6,0,'#65e6fc',1.7);ellipse(x,y,r+10,r+10,0,'#65e6fc70',.7)}
 let fs=clamp(16*Math.sqrt(s),12,19),txt=p.title,ly=y+r+(special?26:18);
 if(!id&&r>35){ly=y;fs=Math.min(31,r*.36);if(s>1.55){logo(p,x,y-23,24);ly+=22}}
 ctx.font='620 '+fs+'px Inter';let w=ctx.measureText(txt).width+14;
 if(id&&s>1.65&&p.on)logo(p,x,y,Math.min(28,r*.55));
 if(!mode&&(s>.43||special||!id||zoom===1)&&p.on&&room(x,ly,w,fs+4,special||!id||zoom===1)){
 if(special&&(id||r<=35))pill(x,ly,w+8,fs+11,'#76e4ff','#92eaff');
 label(txt,x,ly,fs,(special||(!id&&r>35))?'#07172c':'#f1f6ff',id?630:760);hits.push({x,y:ly,w:w/2+3,h:14,obj:p});
 if(p.member && s>=.68){
   const by=ly+fs/2+(special?26:22);
   if(x>65&&x<W-65&&by<H-12&&room(x,by,150,19,true)){
      const bw=drawMembership(p,x,by);
      hits.push({x,y:by,w:bw/2,h:11,obj:p});
   }
 }
 }
 ctx.globalAlpha=1;if(p.on){hits.push({x,y,r:r+3,obj:p});room(x,y,r*1.7,r*1.7,true)}
 }
 tiny.sort((a,b)=>Number(b.special)-Number(a.special)||b.p.rank-a.p.rank);
 for(let {p,x,y,r,special} of tiny){
 let rad=clamp(s*2.15,10,21),show=s>3.3&&p.logo;
 if(show&&room(x,y,rad*2,rad*2,special)){if(logo(p,x,y,rad))hits.push({x,y,r:rad,obj:p})}else rad=r;
 if(s<1.6&&!hot&&mode)continue;let name=p.name.length>26?p.name.slice(0,24)+'…':p.name,ly=y+rad+20;ctx.font='530 13px Inter';let w=ctx.measureText(name).width+16;
 if(room(x,ly,w,21,special)){pill(x,ly,w,22,special?'#7ce4ff':'#0b1429ee',special?'#9aeaff':'#314363');label(name,x,ly,13,special?'#071325':'#e2edff',530);hits.push({x,y:ly,w:w/2,h:11,obj:p})}
 }
 if(!visible.length)label('No matching projects. Clear filters to explore.',W/2,H/2,15);
}
let pointers=new Map,drag=null,pinch=0;
function cursor(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function hit(x,y){let best=1,obj=null;for(let i=hits.length-1;i>=0;i--){let b=hits[i],d=b.r?dist(b.x-x,b.y-y)/b.r:Math.max(Math.abs(x-b.x)/b.w,Math.abs(y-b.y)/b.h);if(d<best){best=d;obj=b.obj}}return obj}
const hint=$('#hint');
function clearTip(){hot=null;hint.hidden=true;canvas.style.cursor='';redraw()}
canvas.onpointerdown=e=>{if(e.button)return;canvas.setPointerCapture(e.pointerId);token++;let [x,y]=cursor(e);pointers.set(e.pointerId,[x,y]);drag={x,y,cx,cy,moved:pointers.size>1};pinch=0;clearTip()};
canvas.onpointermove=e=>{
 let [x,y]=cursor(e);
 if(pointers.has(e.pointerId)&&drag){
 pointers.set(e.pointerId,[x,y]);if(pointers.size>=2){let [a,b]=[...pointers.values()],len=dist(a[0]-b[0],a[1]-b[1]);if(pinch&&len)changeZoom(len/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=len;return}
 if(!pinch){if(dist(x-drag.x,y-drag.y)>4)drag.moved=true;if(drag.moved){cx=drag.cx-(x-drag.x)/(zoom*base);cy=drag.cy-(y-drag.y)/(zoom*base);redraw()}}return}
 if(e.pointerType==='touch')return;
 let o=hit(x,y);if(o!==hot){hot=o;redraw();canvas.style.cursor=o?'pointer':''}
 if(o){hint.hidden=false;hint.innerHTML=o.label?esc(o.label)+'<small>'+o.pts.filter(p=>p.on).length+' projects · Zoom in</small>':esc(o.name)+membershipBadge(o)+'<small>'+esc(types[o.type])+' · '+esc(o.cat[0])+'</small>';hint.style.left=clamp(x+15,4,W-hint.offsetWidth-5)+'px';hint.style.top=(y>H-95?y-hint.offsetHeight-15:y+18)+'px'}else hint.hidden=true
};
canvas.onpointerup=e=>{
 pointers.delete(e.pointerId);let [x,y]=cursor(e);let o=hit(x,y);if(drag&&!drag.moved&&o){if(o.label)go(o.fx,o.fy,Math.max(2.6,Math.min((W-70)/(o.rx*2.15),(H-145)/(o.ry*2.9)))/base);else select(o,!o.ball||mobile())}
 if(!pointers.size)drag=null;clearTip()
};
canvas.onpointercancel=()=>{pointers.clear();drag=null;clearTip()};canvas.onpointerleave=clearTip;
canvas.onwheel=e=>{e.preventDefault();clearTip();changeZoom(Math.exp(clamp(-e.deltaY*(e.deltaMode?.04:.002),-.52,.52)),...cursor(e))};
canvas.ondblclick=e=>{let [x,y]=cursor(e);if(!hit(x,y))changeZoom(1.7,x,y,true)};
canvas.onkeydown=e=>{if(['+','=','-'].includes(e.key))changeZoom(e.key==='-'?.71:1.41);if(e.key.startsWith('Arrow')){e.preventDefault();let k=80/(zoom*base);cx+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*k;cy+=((e.key==='ArrowDown')-(e.key==='ArrowUp'))*k;redraw()}};
$('#plus').onclick=()=>changeZoom(1.55,W/2,H/2,true);$('#minus').onclick=()=>changeZoom(1/1.55,W/2,H/2,true);$('#center').onclick=fitAll;$('#scale').onclick=home;
function namedProject(){return idx.get(location.hash.replace(/^#project=/,''))}
const initial=namedProject();
layout();apply();
if(initial||!mobile()){current=initial||vs;showDetail()}
resize();
if(initial)focusOn(initial);
window.addEventListener('hashchange',()=>{let p=namedProject();if(p){setView(0,false);select(p,true,false,false)}else select(null)});
new ResizeObserver(resize).observe(canvas);document.fonts.ready.then(redraw);

})();
