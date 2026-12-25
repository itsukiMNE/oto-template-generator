// v0.06: instant filename/metadata feedback; preserve existing OTO generation behavior.
(()=>{'use strict';
const E=OTOEngine,$=id=>document.getElementById(id);
// v0.11: Localize the display only. Keep raw engine results/messages and file names.
const L=OTOI18n,t=L.t;
let infoSource='等待导入文件。',copied=false;
function setInfo(value){infoSource=value;paintInfo();}
function paintInfo(){$('fileInfo').textContent=infoSource.split('\n').map(L.message).join('\n');}
function paintNames(){for(const [key,label] of [['reclist','选择录音表'],['bgm','选择 BGM 配置'],['oto','选择已有原音设定']])if(!$(key+'File').dataset.loaded)$(key+'Name').textContent=t(label);}
function paintCopy(){$('copy').textContent=t(copied?'已复制':'复制完整 OTO');}
function localLabel(el,source){el.dataset.i18n=source;el.textContent=t(source);}
let mode='new',files={reclist:'',bgm:'',oto:''},reclistFilename='',bgmFilename='',results=null,inputEncoding='cp932';
// v0.06: Only automatic detection updates controls until the user explicitly changes them.
let manualType=false,manualNewBpm=false;
function readFile(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>{const b=r.result;let s;try{s=new TextDecoder('utf-8',{fatal:true}).decode(b);return resolve({text:s,encoding:'utf8'});}catch(_){}try{s=new TextDecoder('shift_jis').decode(b);resolve({text:s,encoding:'cp932'});}catch(e){reject(e);}};r.onerror=()=>reject(r.error);r.readAsArrayBuffer(file);});}
for(const [id,key] of [['reclistFile','reclist'],['bgmFile','bgm'],['otoFile','oto']])$(id).addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const v=await readFile(f);files[key]=v.text;if(key==='bgm')bgmFilename=f.name;if(key==='reclist')reclistFilename=f.name;inputEncoding=v.encoding;$(key+'File').dataset.loaded='1';$(key+'Name').textContent=f.name; if(key==='oto')$('encoding').value=v.encoding;syncDetectedInputs(key);inspect();}catch(err){setInfo('读取失败：'+err.message);}});
// v0.06: Run detection immediately after each TXT import; do not wait for both files.
function syncDetectedInputs(key){
 if(mode!=='new')return;
 if(key==='reclist' && !manualType){
  try{const detected=E.parseReclist(files.reclist,null,reclistFilename).type;
   $('type').value=detected;
  }catch(_){$('type').value='';}
 }
 if(key==='bgm' && !manualNewBpm){
  const detected=E.detectBpm(files.bgm,bgmFilename);
  $('newManualBpm').value=detected??'';
 }
}
function inspect(){try{
 if(mode==='new'){
  const messages=[];
  let r=null,b=null;
  if(files.reclist){
   try{r=E.parseReclist(files.reclist,$('type').value||null,reclistFilename);
    messages.push(`Reclist: ${r.type} · ${r.rows.length} 个 WAV 项目`);
   }catch(e){messages.push('Reclist: '+e.message);}
  }
  if(files.bgm){
   const detected=E.detectBpm(files.bgm,bgmFilename);
   messages.push('BGM BPM: '+(detected??($('newManualBpm').value||'未识别，请手动填写')));
   try{b=E.parseBgm(files.bgm,bgmFilename,$('newManualBpm').value);
    messages.push(`BGM: ${b.bpm} BPM / ${b.mora||'?'} mora · Recording Start ${b.record}s · Vocal Start ${b.vocal}s · WAV 内首音 ${Math.round(b.p0)}ms`);
   }catch(e){messages.push('BGM: '+e.message);}
  }
  setInfo(messages.join('\n')||'等待导入文件。');
  const type=r?.type||$('type').value;
  // v0.08: CVVC has fixed high/medium VC groups and selectable low-priority VC phonemes.
  const vc=['RENTAN_JUTSU','VCV','CVVC'].includes(type),n=type==='VCV',cvvc=type==='CVVC';
  $('vcOptions').classList.toggle('hidden',!vc);$('nasalOptions').classList.toggle('hidden',!n);
  $('vcGroups').classList.toggle('hidden',cvvc);$('cvvcVcGroups').classList.toggle('hidden',!cvvc);
  if(vc && $('vcOptions').dataset.activeType!==type){for(const x of document.querySelectorAll('input[name="vc"]'))x.checked=E.HIGH.includes(x.value)&&!(n&&['n','m'].includes(x.value));
   for(const x of document.querySelectorAll('input[name="cvvcLow"]'))x.checked=false;
   $('vcOptions').dataset.activeType=type;}
 }else{if(files.oto)setInfo(`已有 OTO · ${E.parseOto(files.oto).rows.length} 条 · 保留每条先行线绝对位置。`);}
 }catch(e){setInfo('请检查输入：'+e.message);}}
$('type').addEventListener('change',()=>{if(mode==='new')manualType=true;inspect();});
$('newManualBpm').addEventListener('input',()=>{manualNewBpm=true;inspect();});
for(const b of document.querySelectorAll('[data-mode]'))b.addEventListener('click',()=>{mode=b.dataset.mode;for(const x of document.querySelectorAll('[data-mode]'))x.classList.toggle('active',x===b);$('newInputs').classList.toggle('hidden',mode!=='new');$('existingInputs').classList.toggle('hidden',mode!=='existing');$('newOptions').classList.toggle('hidden',mode!=='new');$('existingOptions').classList.toggle('hidden',mode!=='existing');setInfo('等待导入文件。');if(mode==='existing'&&$('type').value==='')$('type').value='CV';results=null;render();inspect();});
function renderGroups(container,defs){container.innerHTML='';for(const def of defs){const div=document.createElement('div');div.className='optiongroup';const header=document.createElement('div'),label=document.createElement('strong');localLabel(label,def.title);const btn=document.createElement('button');btn.type='button';localLabel(btn,'全选 / 取消');header.append(label,btn);div.append(header);const chips=document.createElement('div');chips.className='chips';for(const name of def.items){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.value=name;c.name=def.name;c.checked=def.checked.includes(name);l.append(c,document.createTextNode(' '+name));chips.append(l);}btn.addEventListener('click',()=>{const cs=[...chips.querySelectorAll('input')],all=cs.every(x=>x.checked);cs.forEach(x=>x.checked=!all);});div.append(chips);container.append(div);}}
const medium=E.ALL.filter(x=>!E.HIGH.includes(x)&&!E.LOW.includes(x));
renderGroups($('vcGroups'),[{name:'vc',title:'高优先度',items:E.HIGH,checked:E.HIGH},{name:'vc',title:'中优先度',items:medium,checked:[]},{name:'vc',title:'低优先度',items:E.LOW,checked:[]}]);
// v0.08: CVVC high/medium VC phonemes are required and have no checkboxes.
const fixedCvvc=[{title:'高优先度（固定生成）',items:E.HIGH},{title:'中优先度（固定生成）',items:medium}];
for(const def of fixedCvvc){
 const box=document.createElement('div');box.className='optiongroup';
 const label=document.createElement('strong');localLabel(label,def.title);box.append(label);
 const chips=document.createElement('div');chips.className='chips';
 for(const name of def.items){const item=document.createElement('span');item.className='fixed-vc';item.textContent=name;chips.append(item);}
 box.append(chips);$('cvvcVcGroups').append(box);
}
const lowContainer=document.createElement('div');$('cvvcVcGroups').append(lowContainer);
renderGroups(lowContainer,[{name:'cvvcLow',title:'低优先度（可选）',items:E.LOW,checked:[]}]);
// v0.13: High and medium nasal groups are selected by default; low is optional.
renderGroups($('nasalGroups'),[{name:'nasal',title:'高优先度拨音',items:E.NASAL_HIGH,checked:E.NASAL_HIGH},{name:'nasal',title:'中优先度拨音',items:E.NASAL_MEDIUM,checked:E.NASAL_MEDIUM},{name:'nasal',title:'低优先度拨音',items:E.NASAL_LOW,checked:[]}]);
function chosen(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value);}
// v0.09: Scope selection is independent of the preview filter.
$('allAdjustKinds').addEventListener('click',()=>{const cs=[...document.querySelectorAll('input[name="adjustKind"]')],all=cs.every(x=>x.checked);cs.forEach(x=>x.checked=!all);});
let hasRendered=false;
function render(){hasRendered=true;const tbody=$('previewRows');tbody.innerHTML='';const entries=results?.entries||[],kind=$('filter').value,search=$('search').value.trim().toLowerCase();const shown=entries.filter(e=>(kind==='all'||kind===e.kind)&&(!search||e.alias.toLowerCase().includes(search)));for(const e of shown.slice(0,500)){const tr=document.createElement('tr');for(const val of [e.alias,e.wav,e.offset,e.consonant,e.cutoff,e.pre,e.overlap]){const td=document.createElement('td');td.textContent=String(val);tr.append(td);}tbody.append(tr);}if(!shown.length)tbody.innerHTML='<tr><td colspan="7">'+t('暂无对应条目。')+'</td></tr>';
 $('shownCount').textContent=results?L.shown(Math.min(500,shown.length),shown.length,entries.length):'';
 $('stats').innerHTML='';if(results){for(const [name,n] of Object.entries(results.counts||{'total':entries.length})){if(!n)continue;const stat=document.createElement('div');stat.className='stat';stat.innerHTML=`<strong>${n}</strong>${L.stat(name)}`;$('stats').append(stat);}}
 const warnings=results?.issues||[];$('warnings').classList.toggle('hidden',!warnings.length);$('warnings').textContent=warnings.length?L.warningTitle(warnings.length)+'\n'+warnings.slice(0,40).map(L.message).join('\n')+(warnings.length>40?'\n…':''):'';
 $('download').disabled=$('copy').disabled=!results||!entries.length;
}
$('filter').addEventListener('change',render);$('search').addEventListener('input',render);
$('generate').addEventListener('click',()=>{try{
 if(mode==='new'){
  if(!files.reclist||!files.bgm)throw Error('请先导入 Reclist TXT 和 BGM TXT');
  const reclist=E.parseReclist(files.reclist,$('type').value||null,reclistFilename),bgm=E.parseBgm(files.bgm,bgmFilename,$('newManualBpm').value);
  results=E.generate(reclist,bgm,{duplicate:$('duplicates').value,vcGroups:reclist.type==='CVVC'?chosen('cvvcLow'):chosen('vc'),nasalGroups:chosen('nasal'),generateR:$('r').checked,generateU2:$('u2').checked,overlap:$('overlap').value});
 }else{
  if(!files.oto)throw Error('请先导入已有 oto.ini');const type=$('type').value||'CV',bpm=Number($('manualBpm').value);if(!(bpm>0))throw Error('BPM 必须大于零');
  const original=E.parseOto(files.oto);results=E.existingAdjust(original,{type,bpm,kinds:chosen('adjustKind'),changeOffset:$('changeOffset').checked,changeConsonant:$('changeConsonant').checked,changeCutoff:$('changeCutoff').checked,changeOverlap:$('changeOverlap').checked,overlap:$('existingOverlap').value});results.counts={total:results.entries.length};
 }
 render();$('previewRows').scrollTop=0;
 }catch(e){results=null;render();setInfo('无法生成：'+e.message);}});
$('reset').addEventListener('click',()=>{for(const x of document.querySelectorAll('input[name="vc"]'))x.checked=E.HIGH.includes(x.value)&&!($('type').value==='VCV'&&['n','m'].includes(x.value));
for(const x of document.querySelectorAll('input[name="cvvcLow"]'))x.checked=false;for(const x of document.querySelectorAll('input[name="nasal"]'))x.checked=E.NASAL_COMMON.includes(x.value);$('duplicates').value='1';$('overlap').value='auto';$('r').checked=$('u2').checked=true;
// v0.09: Reset adjustment scope to all groups.
for(const x of document.querySelectorAll('input[name="adjustKind"]'))x.checked=true;results=null;render();});
function currentText(){return E.otoText(results.entries,results.lineSequence);}
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(currentText());copied=true;paintCopy();setTimeout(()=>{copied=false;paintCopy();},1300);}catch(e){alert(t('复制失败，请使用下载功能。'));}});
$('download').addEventListener('click',()=>{if(!results)return;const txt=currentText();let bytes;if($('encoding').value==='cp932'){
  const encoded=encodeCp932(txt);if(encoded.unsupported?.length){alert(t('存在 CP932 不支持的字符，请检查别名或改用 UTF-8。'));return;}bytes=encoded.bytes;
 }else bytes=new TextEncoder().encode(txt);
 const blob=new Blob([bytes],{type:'application/octet-stream'}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='oto.ini';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
// Redraw display text without regenerating entries or resetting any settings.
function refreshLanguage(){
 L.apply();paintNames();paintCopy();paintInfo();
 if(hasRendered)render();
 else $('previewRows').querySelector('td').textContent=t('请先导入文件并生成。');
}
for(const el of document.querySelectorAll('input[name="language"]'))el.addEventListener('change',()=>{if(el.checked){L.setLanguage(el.value);refreshLanguage();}});
refreshLanguage();
})();
