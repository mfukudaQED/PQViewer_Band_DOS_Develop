// SPDX-License-Identifier: MPL-2.0
import {mountPluginLauncher} from "./plugin-launcher.js";
// Shared plugin icon catalog from PQViewer_3DXR 7644a0f.
const marks={
  "file-data":"M3 6h7l2 2h9v11H3z M3 11h18",
  appearance:"M12 3a9 9 0 1 0 0 18c5 0-2-7 5-7 7 0 4-11-5-11 M7 12h1 M10 8h1 M15 8h1",
  "atoms-bonds":"M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M2 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M6 15l5-7m2 0 5 7",
  materials:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M7 11q1-4 5-4 M6 18q10 0 13-11",
  polyhedra:"M12 2 3 9l9 13 9-13z M3 9l9 4 9-4 M12 2v20",
  supercell:"M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M3 12l9 5 9-5 M7.5 9.5l9-5",
  md:"M6 4v16l13-8z", "camera-view":"M3 7h5l2-3h4l2 3h5v13H3z M8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  symmetry:"M12 2v20M8 6 2 16h6z M16 6l6 10h-6z",
  "local-symmetry":"M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 2v5m0 10v5M2 12h5m10 0h5",
  reciprocal:"M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10",
  unfolding:"M3 19Q8 4 21 5 M3 5q12 0 18 14 M12 3v18",
  builder:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.2-3.2a5.6 5.6 0 0 1-7.3 7.3l-7.7 7.7a2 2 0 0 1-2.8-2.8l7.7-7.7a5.6 5.6 0 0 1 7.3-7.3ZM5 19l.2-.2",
  interface:"M3 7h18l-4-4M21 17H3l4 4",field:"M2 12C5-2 9 2 12 12s7 14 10 0",
  objects:"M2 12l6-9 6 9z M9 17a5 5 0 1 0 10 0 5 5 0 1 0-10 0",
  speck:"M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2",
  webxr:"M2 6h20v12h-7l-3-4-3 4H2z M6 11h2m8 0h2",
  keymap:"M2 5h20v14H2z M6 10h1m4 0h1m4 0h1M8 15h8",
  "debug-status":"M3 4.5h18v12H3zM12 16.5v3m-4 0h8M5.6 10.7h3l1.4-2.8 2 5.1 1.8-3h4.6",
  "blender-export":"M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5",
  layers:"M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5",
  panel:"M2 4h20v16H2z M9 4v16",menu:"M4 6h16M4 12h16M4 18h16",
  eye:"M2 12Q12-2 22 12Q12 26 2 12 M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0"
};
const artwork={"symmetry":"<path d=\"M12 2v3m0 3v3m0 3v3m0 3v2M8 5 2 9v6l6 4ZM16 5l6 4v6l-6 4Z\"/>","unfolding":"<path stroke-width=\"2.6\" d=\"M2 18C6 18 7 5 12 5s6 13 10 13\"/><path stroke-width=\"1.15\" d=\"M2 6C6 6 7 19 12 19S18 6 22 6\"/><circle cx=\"12\" cy=\"5\" r=\"2\" stroke=\"none\" fill=\"currentColor\"/>","interface":"<path d=\"M2 12h20\"/><circle cx=\"5\" cy=\"6\" r=\"2.2\"/><circle cx=\"5\" cy=\"18\" r=\"2.3\" stroke=\"none\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"6\" r=\"2.2\"/><circle cx=\"12\" cy=\"18\" r=\"2.3\" stroke=\"none\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"6\" r=\"2.2\"/><circle cx=\"19\" cy=\"18\" r=\"2.3\" stroke=\"none\" fill=\"currentColor\"/>","vector":"<path d=\"M3 10l6-6H5M9 4v4M14 9l7-4-1 4M21 5l-4-1M4 21l3-7-4 2M7 14l2 4M14 21l6-6h-4m4 0v4\"/><circle cx=\"3\" cy=\"10\" r=\"1.4\" stroke=\"none\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"9\" r=\"1.4\" stroke=\"none\" fill=\"currentColor\"/><circle cx=\"4\" cy=\"21\" r=\"1.4\" stroke=\"none\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"21\" r=\"1.4\" stroke=\"none\" fill=\"currentColor\"/>","rcp":"<path d=\"M2 12C2 2 12 2 17 5S23 17 17 20 2 20 2 12ZM3 8C14 7 7 18 20 16M12 4c4 2 1 7 9 7\"/>"};
const pluginSvg=k=>Object.hasOwn(artwork,k)?'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+artwork[k]+'</svg>':'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+(k==="atom"?[0,60,120].map(a=>'<ellipse cx="12" cy="12" rx="11" ry="4.3" transform="rotate('+a+' 12 12)"/>').join("")+'<circle cx="12" cy="12" r="1"/>':'<path d="'+(marks[k]||marks.layers)+'"/>')+'</svg>';
Object.assign(marks,{map2d:"M3 3h18v18H3zM3 15c5-8 10 3 18-7M3 10c5-6 11 4 18-2",colorbars2d:"M4 3h5v18H4zM15 3h5v18h-5zM4 8h5M4 13h5M4 17h5M15 8h5M15 13h5M15 17h5",axes2d:"M4 3v17h17M4 8h3M4 14h3M10 20v-3M16 20v-3",grid2d:"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18",mouse2d:"M8 3h8a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM4 10h16M12 3v7",text2d:"M5 5h14M12 5v14M8 19h8",code2d:"M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"});
const quickIcon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 2.7 7.65 5.05 10.25 5.43 8.37 7.26 8.82 9.85 6.5 8.63 4.18 9.85 4.63 7.26 2.75 5.43 5.35 5.05Z" stroke-linejoin="round"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/></svg>';
Object.assign(marks,{file:marks["file-data"],plot:marks.panel,series:"M3 5h18M3 12h18M3 19h18M5 3v4M12 10v4M18 17v4",style:"M3 17 9 8l6 5 6-10M3 21h18",legend:"M3 6h7M13 6h8M3 12h7M13 12h8M3 18h7M13 18h8",axes:marks.axes2d,grid:marks.grid2d,mouse:marks.mouse2d,text:marks.text2d,code:marks.code2d,export:marks["blender-export"],play:marks.md,status:marks["debug-status"]});
/** Mount navigation without recreating scientific controls or changing their state. */
export function mountLineShell({panel, entries}) {
  if(!panel || !entries?.length) throw new Error("Line panels are required before mounting the shell");
  const doc=panel.ownerDocument, win=doc.defaultView;
  const touchQuery=win.matchMedia("(max-width: 759px) and (pointer: coarse)");
  const fineQuery=win.matchMedia("(any-pointer: fine)");
  const syncDensity=()=>{doc.documentElement.dataset.pqvDensity=touchQuery.matches&&!fineQuery.matches?"touch":"compact";};
  syncDensity();
  for(const query of [touchQuery,fineQuery])query.addEventListener("change",syncDensity);

  const el=(tag,cls,text)=>{const node=doc.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;};
  const entryMap=new Map(entries.map(e=>[e.id,e]));
  const summary=panel.querySelector("summary");
  const title=summary.querySelector("b")||summary.prepend(el("b"))||summary.querySelector("b");
  title.replaceChildren(doc.createTextNode("Control"),el("span","pqNavTitleSuffix"," Panel"));
  // Legacy controls and listeners are kept in the appropriate panel by the adapter.
  const legacySearch=panel.querySelector(".panelSearchWrap");
  if(legacySearch)legacySearch.hidden=true;
  const detailStrip=el("div","pqvPluginUiBox");detailStrip.id="pqvSettingsDetail";
  const detailRow=el("div","pqvPluginUiRow");detailRow.setAttribute("role","group");detailRow.setAttribute("aria-label","Detail level");
  detailStrip.append(detailRow);
  const details=["Basic","Advanced","Expert"].map((label,i)=>{
    const b=el("button",null,label);b.type="button";b.dataset.pqvDetail=String(i);b.setAttribute("aria-pressed",String(i===0));detailRow.append(b);return b;
  });
  const searchToggle=el("button","pqSharedSearchToggle");searchToggle.type="button";searchToggle.id="controlSearchToggle";
  searchToggle.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.9"/><path d="m16 16 5 5"/></svg>';
  searchToggle.title="Search plugins and settings (Ctrl+/)";searchToggle.setAttribute("aria-label","Search plugins and settings");searchToggle.setAttribute("aria-controls","controlSearchBox");searchToggle.setAttribute("aria-expanded","false");
  summary.append(detailStrip,searchToggle);
  // The header is not a second collapse control: the viewport button owns that interaction.
  summary.addEventListener("click",e=>e.preventDefault());
  const top=el("div");top.id="pqvControlTop";
  const searchBox=el("section");searchBox.id="controlSearchBox";searchBox.hidden=true;
  const searchLabel=el("label","controlSearchLabel");
  searchLabel.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.9"/><path d="m16 16 5 5"/></svg>';
  const input=el("input");input.type="search";input.id="controlSearchInput";input.placeholder="Search plugins and settings…";input.autocomplete="off";
  input.setAttribute("role","combobox");input.setAttribute("aria-label","Search plugins and settings");input.setAttribute("aria-autocomplete","list");input.setAttribute("aria-controls","pqvSearchResults");input.setAttribute("aria-expanded","false");searchLabel.append(input);
  const clear=el("button",null,"×");clear.id="controlSearchClear";clear.type="button";clear.setAttribute("aria-label","Clear search");
  const list=el("div");list.id="pqvSearchResults";list.setAttribute("role","listbox");list.setAttribute("aria-label","Search results");list.hidden=true;
  const searchStatus=el("small",null,"Search plugins and settings");searchStatus.id="controlSearchStatus";searchStatus.setAttribute("role","status");
  searchBox.append(searchLabel,clear,list,searchStatus);top.append(searchBox);panel.append(top);
  const body=el("div","pqShellBody"),host=el("div","pqNavHost"),rail=el("nav","pqNavRail"),content=el("div","pqShellContent");
  rail.setAttribute("aria-label","Plugins");host.append(rail);body.append(host,content);panel.append(body);
  entries.forEach(e=>{e.element.classList.remove("grpCollapsed","searchHidden","detailHidden");content.append(e.element);});
  let selected=entries[0].id, quality=0, shown=false, first=true, launcher, hits=[], focusIndex=-1;
  const navButtons=new Map(),press=(b,on)=>b?.setAttribute("aria-pressed",String(on));
  function button(id,name,markup){
    const b=el("button");b.type="button";b.title=name;b.setAttribute("aria-label",name);b.innerHTML=markup;b.append(el("span",null,name));b.lastChild.setAttribute("aria-hidden","true");b.dataset.key=id;press(b,false);rail.append(b);return b;
  }
  const menu=button("menu","Plugin names",pluginSvg("menu"));menu.className="pqNavLabelsToggle";menu.setAttribute("aria-expanded","false");
  const quick=button("quick","Quick Access",quickIcon);
  function closeNames(){rail.removeAttribute("data-show-names");press(menu,false);menu.setAttribute("aria-expanded","false");}
  menu.onclick=()=>{const on=rail.toggleAttribute("data-show-names");press(menu,on);menu.setAttribute("aria-expanded",String(on));};
  quick.addEventListener("click",closeNames);
  function refresh(){
    for(const e of entries){const inactive=shown||e.id!==selected;e.element.hidden=inactive;e.element.classList.toggle("pqInactive",inactive);}
    for(const [id,b] of navButtons)press(b,!shown&&id===selected);
    press(quick,shown);panel.classList.toggle("pqLauncherShowing",shown);
  }
  function open(id,tab){
    const e=entryMap.get(id);if(!e)return false;
    const switching=selected!==id||shown;
    first=false;launcher?.dismiss();shown=false;selected=id;closeNames();setSearchOpen(false);
    if(!panel.open)panel.open=true;
    e.element.classList.remove("grpCollapsed","searchHidden","detailHidden");
    e.open?.(tab);e.setDetail?.(quality);
    refresh();if(switching||tab)content.scrollTop=0;scheduleMeasure();return true;
  }
  for(const e of entries){
    const iconKey=typeof e.icon==="string"&&Object.hasOwn(marks,e.icon)?e.icon:e.id;
    const b=button(e.id,e.name,pluginSvg(iconKey));b.dataset.navKey=e.id;b.onclick=()=>open(e.id);navButtons.set(e.id,b);
  }
  launcher=mountPluginLauncher(doc,content,quick,{
    entries(){return entries.map(e=>({id:e.id,name:e.shortName||e.name,fullName:e.name,group:e.group||"Tools",icon:navButtons.get(e.id).querySelector("svg")}));},
    open(id){open(id);navButtons.get(id)?.focus({preventScroll:true});},
    visibility(on){shown=on;if(on){closeNames();setSearchOpen(false);}refresh();content.scrollTop=0;}
  });
  function showQuickAccess(){if(!panel.open)panel.open=true;first=false;launcher.open();scheduleMeasure();}
  panel.addEventListener("toggle",()=>{if(!panel.open){launcher.dismiss();closeNames();setSearchOpen(false);}else if(first)showQuickAccess();scheduleMeasure();});
  function applyDetail(value){
    if(typeof value==="string")value=["basic","advanced","expert"].indexOf(value.toLowerCase());
    if(!Number.isFinite(+value))return;
    quality=Math.max(0,Math.min(2,+value|0));details.forEach((b,i)=>press(b,quality===i));
    for(const e of entries)e.setDetail?.(quality);
    scheduleMeasure();
  }
  details.forEach((b,i)=>b.onclick=()=>applyDetail(i));
  const norm=s=>String(s||"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const words=id=>String(id||"").replace(/([a-z0-9])([A-Z])/g,"$1 $2");
  const aliases={pXLabel:"x axis title",pYLabel:"y axis title",pXMin:"x axis range minimum",pXMax:"x axis range maximum",pYMin:"y axis range minimum",pYMax:"y axis range maximum",pXLog:"logarithmic x axis",pYLog:"logarithmic y axis",pLegendShow:"legend on off show",pLegendSize:"font legend",animFrame:"animation playback seek",autoStyle:"automatic series line color",errorEnable:"error bar",pointSize:"marker size",commonWidth:"line width",panelPos:"control panel position",multiRows:"multiplot rows",multiCols:"multiplot columns",multiWSpace:"horizontal gap margin spacing",multiHSpace:"vertical gap margin spacing",exportCfg:"configuration JSON export",importCfg:"configuration JSON import",themePreset:"theme dark light"};
  function records(e){
    if(Array.isArray(e.search))return e.search;
    return [...e.element.querySelectorAll("input[id],select[id],textarea[id],button[id]")].map(node=>({id:node.id,node,label:node.closest("label")?.textContent.trim()||node.textContent.trim()||words(node.id),level:0}));
  }
  function numericLevel(value){if(Number.isFinite(+value))return Math.max(0,Math.min(2,+value|0));const i=["basic","advanced","expert"].indexOf(String(value).toLowerCase());return i<0?0:i;}
  function selection(i,scroll=false){
    focusIndex=i;[...list.children].forEach((b,j)=>b.setAttribute("aria-selected",String(i===j)));
    if(i<0)input.removeAttribute("aria-activedescendant");
    else {const row=list.children[i];input.setAttribute("aria-activedescendant",row.id);if(scroll)row.scrollIntoView({block:"nearest"});}
  }
  function search(){
    const q=norm(input.value),tokens=q.split(" ").filter(Boolean);hits=[];list.replaceChildren();
    list.hidden=!tokens.length||searchBox.hidden;input.setAttribute("aria-expanded",String(!list.hidden));
    if(tokens.length&&!list.hidden){
      const corpus=[];
      for(const e of entries){
        corpus.push({e,name:e.name,path:"Plugin",alias:e.id,plugin:true});
        for(const r of records(e)){
          if(!r.node||r.node.matches("input[type=file][hidden]"))continue;
          const tab=typeof r.tab==="string"&&e.tabs?.find(t=>t.id===r.tab);
          corpus.push({e,r,name:r.label||words(r.id),path:[e.name,tab?.name].filter(Boolean).join(" · "),alias:[r.id,words(r.id),aliases[r.id],r.alias].filter(Boolean).join(" "),level:numericLevel(r.level)});
        }
      }
      hits=corpus.flatMap(h=>{
        const name=norm(h.name),hay=norm(h.name+" "+h.path+" "+h.alias);
        if(!tokens.every(t=>t.length===1?hay.split(" ").includes(t):hay.includes(t)))return [];
        const score=name===q?100:name.startsWith(q)?70:name.includes(q)?55:tokens.every(t=>name.includes(t))?40:10;
        return [{...h,score:score+(h.plugin?6:0)}];
      }).sort((a,b)=>b.score-a.score).slice(0,24);
      hits.forEach((h,i)=>{
        const row=el("div");row.id="pqvSearchResult"+i;row.dataset.result=String(i);if(h.r)row.dataset.settingKey=h.r.id;
        row.setAttribute("role","option");row.append(el("strong",null,h.name),el("span",null,[h.path,h.plugin?"":["Basic","Advanced","Expert"][h.level]].filter(Boolean).join(" · ")));list.append(row);
      });
    }
    searchStatus.textContent=!tokens.length?"Search plugins and settings":!hits.length?"No matching settings":win.matchMedia("(any-pointer:fine)").matches?"↑ ↓ Select   Enter Open   Esc Close":"Tap a result to jump";
    selection(hits.length?0:-1);
  }
  function setSearchOpen(on){
    searchBox.hidden=!on;press(searchToggle,on);searchToggle.setAttribute("aria-expanded",String(on));
    if(on){closeNames();search();input.focus({preventScroll:true});}
    else {list.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");}
  }
  function openForElement(node){
    if(!node)return false;
    const e=entries.find(x=>x.element===node||x.element.contains(node));if(!e)return false;
    const r=records(e).find(x=>x.node===node||x.node?.contains(node)||node.contains(x.node));
    open(e.id,r?.tab||"all");const target=r?.node||node;
    const required=numericLevel(r?.level??0);
    if(required>quality)applyDetail(required);
    const returned=e.reveal?.(node);if(Number.isFinite(+returned)&&+returned>quality)applyDetail(+returned);
    return true;
  }
  win.pqBandRevealTarget=openForElement;
  win.pqBandOpenQuick=showQuickAccess;
  function activate(i){
    const h=hits[i];if(!h)return;
    if(!h.r){open(h.e.id);return;}
    open(h.e.id,h.r.tab||"all");
    if(h.level>quality)applyDetail(h.level);
    const target=h.r.node;
    const returned=h.e.reveal?.(target);if(Number.isFinite(+returned)&&+returned>quality)applyDetail(+returned);
    const row=target.closest("label")||target;
    row.classList.add("pqvSearchTarget");
    win.requestAnimationFrame(()=>{row.scrollIntoView({block:"center",inline:"nearest"});const selector="input:not([type=file]):not(.nativeHiddenSelect),select:not(.nativeHiddenSelect),textarea,button";const control=row.matches(selector)?row:row.querySelector(selector);if(control?.getClientRects().length)control.focus({preventScroll:true});});
    win.setTimeout(()=>row.classList.remove("pqvSearchTarget"),2200);
  }
  searchToggle.onclick=()=>setSearchOpen(searchBox.hidden);
  clear.onclick=()=>{input.value="";search();input.focus();};
  input.addEventListener("input",search);
  input.addEventListener("keydown",e=>{
    if(e.isComposing||searchBox.hidden||!["Escape","ArrowDown","ArrowUp","Enter"].includes(e.key))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(e.key==="Escape"){setSearchOpen(false);searchToggle.focus();return;}
    if(e.key==="Enter"){activate(focusIndex);return;}
    if(hits.length)selection((focusIndex+(e.key==="ArrowDown"?1:-1)+hits.length)%hits.length,true);
  });
  list.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.target.closest("[data-result]"))e.preventDefault();});
  list.addEventListener("click",e=>{const row=e.target.closest("[data-result]");if(row)activate(+row.dataset.result);});
  function outside(e){if(!rail.contains(e.target))closeNames();if(!searchBox.hidden&&!searchBox.contains(e.target)&&!searchToggle.contains(e.target))setSearchOpen(false);}
  doc.addEventListener("pointerdown",outside);
  doc.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==="/"){e.preventDefault();if(!panel.open){first=false;panel.open=true;}setSearchOpen(true);}
    if(e.key==="Escape"){closeNames();if(!searchBox.hidden)setSearchOpen(false);}
  });
  // Do not let plot shortcuts accidentally run while the navigator is focused.
  panel.addEventListener("keydown",e=>{
    if(!e.target.closest(".pqNavRail,.pqvPluginUiRow,.pqLauncherInline,.pqTabs,#controlSearchBox,#controlSearchToggle"))return;
    if((e.ctrlKey||e.metaKey)&&e.key==="/"){e.preventDefault();setSearchOpen(true);}
    else if(e.key==="Escape"){const hadNames=rail.hasAttribute("data-show-names");closeNames();if(!searchBox.hidden){setSearchOpen(false);searchToggle.focus();}else if(hadNames)menu.focus();}
    e.stopPropagation();
  });
  const px=v=>parseFloat(v)||0;
  let pending=false;
  function measure(){
    if(!panel.open)return;const style=win.getComputedStyle(panel),ss=win.getComputedStyle(summary),ts=win.getComputedStyle(title);
    const gap=px(ss.columnGap),room=summary.clientWidth-px(ss.paddingLeft)-px(ss.paddingRight);
    const width=(text,s,weight=s.fontWeight)=>{const measureCanvas=measure.canvas||(measure.canvas=doc.createElement("canvas"));const ctx=measureCanvas.getContext("2d");if(!ctx)return text.length*px(s.fontSize)*.7;ctx.font=[s.fontStyle,weight,s.fontSize,s.fontFamily].join(" ");return ctx.measureText(text).width;};
    const box=s=>px(s.paddingLeft)+px(s.paddingRight)+px(s.borderLeftWidth)+px(s.borderRightWidth)+px(s.marginLeft)+px(s.marginRight);
    const detailWidth=box(win.getComputedStyle(detailStrip))+box(win.getComputedStyle(detailRow))+details.reduce((n,b)=>{const bs=win.getComputedStyle(b);return n+Math.max(px(bs.minWidth),box(bs)+Math.ceil(width(b.textContent,bs,"600")));},0);
    const searchWidth=searchToggle.getBoundingClientRect().width+2*gap;
    const full=width("Control Panel",ts),short=width("Control",ts),stacked=short+detailWidth+searchWidth+2>room;
    const shortTitle=stacked?full+searchWidth-gap+2>room:full+detailWidth+searchWidth+2>room;
    panel.classList.toggle("pqHeaderStacked",stacked);panel.classList.toggle("pqNavShortTitle",shortTitle);
    const height=Math.max(0,Math.floor(panel.clientHeight-px(style.paddingTop)-px(style.paddingBottom)-summary.offsetHeight));
    if(body.style.height!==height+"px")body.style.height=height+"px";
  }
  function scheduleMeasure(){if(!pending){pending=true;win.requestAnimationFrame(()=>{pending=false;measure();});}}
  const ro=new ResizeObserver(scheduleMeasure);[panel,summary,detailStrip].forEach(node=>ro.observe(node));
  const observer=new MutationObserver(scheduleMeasure);observer.observe(doc.documentElement,{attributes:true,attributeFilter:["style","class"]});doc.fonts?.ready.then(scheduleMeasure);
  panel.classList.add("pqModern","pqReady");applyDetail(0);refresh();
  if(panel.open&&!win.matchMedia("(max-width:760px)").matches)showQuickAccess();
  else if(!panel.open)first=true;
  measure();
  return {open,openForElement,applyDetail,search,showQuickAccess,ownerChanged(){launcher.relocate(panel.ownerDocument);scheduleMeasure();}};
}
