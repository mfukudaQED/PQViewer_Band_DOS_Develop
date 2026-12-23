// SPDX-License-Identifier: MPL-2.0
// UI adapter: original controls and scientific state remain the sole owners.
const $=id=>document.getElementById(id);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const help={
 file:"Open or drag files into the plot. Supported inputs include OpenMX BAND, BANDDAT-like files, DOS/PDOS, unfolded data, orbital metadata and JSON configuration. Reload uses available file handles; clearing the file list does not remove plotted data.",
 plot:"Choose Band + DOS, Band only or DOS only. The divider changes the relative widths in dual mode; plot edges and corners resize the drawing. Reset layout restores the original dimensions.",
 series:"Choose visibility independently for each series. Band and DOS managers support reordering, renaming and automatic styles without altering the underlying data.",
 style:"Select the target series before changing its line, point, spin colors or legend text. The global line width applies to all input series.",
 pdos:"Load PDOS files, then select the series to sum and enter the sum name. The original integration and summing routines are retained.",
 unfold:"Load unfolded-band tables and optional orbital metadata. Use single-column, metadata group or rule selection, then choose scatter, intensity map or both. The source, mode and conditional settings follow the loaded data.",
 analysis:"Analyze the gap of visible bands; mark VBM/CBM. Integrate DOS/PDOS between two energies. Shift the energy reference globally or for a selected target.",
 axes:"Shared Y synchronization and independent Band/DOS ranges or ticks use the original numerical state. Empty range/step values retain automatic behavior.",
 grid:"Shared Y grid and zero-line settings can synchronize Band and DOS. Each panel also has independent grids and guides; visibility is separate from line styling.",
 legend:"Show and style legends independently for Band and DOS. Panel labels are separate annotations. Legend position and dimensions use native plot coordinates.",
 appearance:"Change canvas colors, the UI font and plot labels/ticks independently. The UI uses the same theme and proportional spacing as PQViewer Line.",
 mouse:"Click a plotted point to mark it; drag to zoom, right-drag to pan, wheel to zoom and Shift+wheel to pan. The selection panel lists marks; crosshair settings are here.",
 export:"Export the whole view, Band only or DOS only as PNG using the existing scale. Export or open configuration JSON independently of scientific data.",
 status:"The most recent native viewer messages, including load results and errors."
};
const defs=[
 ["file","File / Data","Input","file",[["files","Files"],["import","Import"]]],
 ["plot","Plot Manager","Input","panel",[["display","Display"],["layout","Layout"]]],
 ["series","Series Manager","Input","layers",[["visibility","Visibility"],["band","Band"],["dos","DOS"]]],
 ["style","Series Style","Visualize","style",[["line","Line"],["point","Point"]]],
 ["pdos","PDOS Sum","Analysis","series",[["sum","Sum"]]],
 ["unfold","Unfolded Band","Analysis","unfolding",[["source","Source"],["map","Map"],["scatter","Scatter"],["transform","Transform"],["sum","Sum"]]],
 ["analysis","Analysis","Analysis","field",[["gap","Gap"],["dos","DOS integration"],["energy","Energy shift"]]],
 ["axes","Axes","Visualize","axes",[["shared","Shared"],["band","Band"],["dos","DOS"]]],
 ["grid","Grid / Zero lines","Visualize","grid",[["shared","Shared"],["band","Band"],["dos","DOS"]]],
 ["legend","Legend / Labels","Visualize","legend",[["band","Band"],["dos","DOS"]]],
 ["appearance","Appearance","Visualize","appearance",[["colors","Colors"],["font","Font"]]],
 ["mouse","Marks / Mouse","Tools","mouse",[["mouse","Mouse"]]],
 ["export","Export / Config","Tools","export",[["image","Image"],["config","Config"]]],
 ["status","Status","Tools","status",[["latest","Latest"]]]
];
const glyph='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9.4a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1"/><circle cx="12" cy="17.2" r=".65" fill="currentColor" stroke="none"/></svg>';

export function mountBandPanels(panel){
 const legacy=[...panel.querySelectorAll(':scope>.grp')];
 const oldTitle=g=>g.querySelector('h4')?.textContent.replace(/[▶▼]/g,'').trim();
 const group=name=>legacy.find(g=>oldTitle(g).startsWith(name));
 const entries=[], map=new Map();
 function caption(n){return n.textContent.replace(/^[\s▶▼<\[]+|[>\]\s]+$/g,'').trim();}
 function titleOf(n){return caption(n.querySelector(':scope>.subTitle,:scope>.analysisSection,:scope>.ufSubsecHead')||n);}
 function note(p,t){const n=make("p","pqLineNote",t);p.append(n);return n;}
 function button(parent,id,text){const n=$(id);if(!n)return;if(text)n.textContent=text;n.type="button";n.dataset.pqDetail="0";parent.append(n);return n;}
 function proxy(parent,id,text,fn){const n=make("button","pqLineAction",text);n.type="button";n.onclick=fn||(()=>$(id)?.click());parent.append(n);return n;}
 function frame(parent,title,body){const f=make("fieldset","pqFramedFieldset pqLineFrame");f.append(make("legend","",title));if(body){f.append(body);body.classList.add("pqBandFrameBody");}parent.append(f);return f;}
 function popHelp(button,name,id){
  button.onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelectorAll(".pqBandHelp").forEach(n=>n.remove());const n=make("div","pqBandHelp pqLineHelp helpPopover");n.setAttribute("role","dialog");n.setAttribute("aria-label",name+" help");const head=make("div","pqLineHelpHead"),close=make("button","","×");close.type="button";close.setAttribute("aria-label","Close help");close.onclick=()=>n.remove();head.append(make("h3","",name),close);n.append(head,make("p","",help[id]));document.body.append(n);let r=button.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-n.offsetWidth-8,r.right-n.offsetWidth))+"px";n.style.top=Math.max(8,Math.min(innerHeight-n.offsetHeight-8,r.bottom+5))+"px";};
 }
 for(const [id,name,cat,icon,tabDefs] of defs){
  const p=make("section","grp pqLinePlugin pqFramedInspector pqBandPlugin");p.dataset.plugin=id;
  const h=make("h4","pqLinePluginTitle",name),hb=make("button","helpBtn");hb.type="button";hb.innerHTML=glyph;hb.title=name+" help";hb.setAttribute("aria-label",hb.title);h.dataset.collapseReady="1";h.append(hb);popHelp(hb,name,id);p.append(h);
  const nav=make("div","pqTabs pqLineTabs");nav.setAttribute("aria-label",name+" sections");p.append(nav);
  const common=make("div","pqLineCommon"),body=make("div","pqLineContents");p.append(common,body);
  let current=tabDefs.length===1?tabDefs[0][0]:"all",detail=0;
  const tabs=[], navs=new Map();const all=tabDefs.length>1?[["all","All"],...tabDefs]:tabDefs;
  if(all.length===1)nav.hidden=true;if(all.length>4)nav.classList.add("pqLineTabsWrap");
  for(const [tid,title] of all){
   const b=make("button","",title);b.type="button";b.dataset.lineTab=tid;b.dataset.bandTab=tid;b.onclick=()=>entry.open(tid);nav.append(b);navs.set(tid,b);
   if(tid==="all")continue;
   const s=make("section","pqFramedMajor pqLineSection");s.dataset.linePane=tid;s.dataset.bandPane=tid;s.append(make("h5","pqFramedMajorTitle",title));body.append(s);tabs.push({id:tid,name:title,element:s});
  }
  if(tabs.length===1)tabs[0].element.classList.add("pqLineSingleTab");
  const entry={id,name,group:cat,icon,element:p,tabs,common,section(t){return tabs.find(x=>x.id===t)?.element;},
   open(t){if(t&&navs.has(t))current=t;refresh();},
   setDetail(v){detail=Number(v)||0;refresh();},
   reveal(n){const t=tabs.find(t=>t.element.contains(n));if(t)current=t.id;const partition=n.closest("[data-band-part]");if(partition)current=partition.dataset.bandPart;const lv=Number(n.closest("[data-pq-detail]")?.dataset.pqDetail||0);if(lv>detail)detail=lv;refresh();return lv;},
   search:[]};
  function refresh(){
   for(const q of p.querySelectorAll("[data-pq-detail]"))q.classList.toggle("pqLineDetailHidden",+q.dataset.pqDetail>detail);
   for(const t of tabs)t.element.hidden=current!=="all"&&current!==t.id;
   for(const q of p.querySelectorAll("[data-band-part]"))q.classList.toggle("pqBandTabHidden",current!=="all"&&current!==q.dataset.bandPart);
   // Unfold tabs retain the single native parent; the Source selector stays in Common.
   p.classList.toggle("pqLineSingleSelection",current!=="all");p.dataset.bandActiveTab=current;
   for(const [k,b] of navs)b.setAttribute("aria-pressed",String(k===current));
  }
  entries.push(entry);map.set(id,entry);panel.append(p);refresh();
 }
 const P=(e,t)=>map.get(e).section(t);
 function useOld(g,p){if(!g)return;g.classList.add("pqBandOldGroup");g.classList.remove("grpCollapsed","filterHidden");p.append(g);}
 function addOriginalGroup(name,p){const g=group(name);useOld(g,p);return g;}
 function take(nodes,parent){for(const n of nodes)parent.append(n);}
 function oldChildren(g){return [...g.querySelectorAll(':scope>.grid')].flatMap(g=>[...g.children]);}
 function moveExceptHeading(g,p){if(!g)return;take(oldChildren(g).filter(n=>!n.classList.contains("br")),p);}
 const file=group("File Picker");useOld(file,P("file","files"));const primaryOpen=$("cpOpenFiles");if(primaryOpen)map.get("file").common.append(primaryOpen);
 note(P("file","import"),"Use the same file picker for Band, DOS/PDOS, unfolded weights, metadata and configuration.");
 proxy(P("file","import"),"productTourBtn","Tutorial");
 const modeFrame=frame(P("plot","display"),"Plot display");
 const mode=$("pqvPlotModeControls");if(mode)modeFrame.append(mode);
 const layout=frame(P("plot","layout"),"View");
 button(layout,"resetL","Reset layout");button(layout,"resetZ","Reset zoom");button(layout,"compactTop","Maximize view");
 note(P("plot","layout"),"Drag the plot edges or corners to resize; drag the divider between Band and DOS.");
 const vis=group("Series Visibility");useOld(vis,P("series","visibility"));
 const manager=group("Series Manager");const nodes=oldChildren(manager);let where=P("series","band");
 for(const n of nodes){if(n.classList.contains("section")){if(n.textContent.includes("DOS"))where=P("series","dos");continue;}if(n.classList.contains("br"))continue;where.append(n);}
 const style=group("Series / Line");
 for(const n of oldChildren(style)){
  if(n.classList.contains("subgrp")){const t=titleOf(n);frame(P("style",t==="Point"?"point":"line"),t==="Point"?"Marker":"Appearance",n);}
  else map.get("style").common.append(n);
 }
 // The shared line width remains the original control.
 const allLW=$("allLW");if(allLW)map.get("style").common.append(allLW.closest("label")||allLW);
 const pdos=addOriginalGroup("PDOS Sum",P("pdos","sum"));
 const conditional=(native,parent,text)=>{if(!native)return;const n=note(parent,text);function refresh(){n.hidden=!native.classList.contains("hidden");}new MutationObserver(refresh).observe(native,{attributes:true,attributeFilter:["class"]});refresh();};
 conditional(pdos,P("pdos","sum"),"Load at least two PDOS series to create a sum.");
 const unfold=group("Unfolded Band")===group("Unfolded Band Sum")?legacy.find(g=>g.id==="ufPanel"):group("Unfolded Band");
 const uf=map.get("unfold");useOld(unfold,uf.common);
 const ufGrid=unfold.querySelector(":scope>.grid");const source=make("div","pqBandPartition"),transform=make("div","pqBandPartition");
 // Keep the built-in UF parent, conditional classes and listeners intact.
 for(const n of [...ufGrid.children]){
  if(n.classList.contains("br")){n.classList.add("pqBandLegacyBreak");continue;}
  if(n.id==="ufIntensitySection"||n.id==="ufScatterSection"){
   n.dataset.bandPart=n.id==="ufIntensitySection"?"map":"scatter";n.classList.add("pqBandFrame");
   continue;
  }
  if(n.id==="ufStatus"||n.id==="ufExportMeta"||n.matches("datalist"))continue;
  const ids=[...n.querySelectorAll("[id]")].map(c=>c.id);
  if(ids.some(i=>["ufEnable","ufTarget","ufMode"].includes(i))||n.id==="ufVis")continue;
  n.dataset.bandPart=ids.some(i=>["ufEoff","ufKscale","ufKoff"].includes(i))?"transform":"source";
  if(n.classList.contains("helpBtn")&&n.previousElementSibling?.dataset.bandPart)n.dataset.bandPart=n.previousElementSibling.dataset.bandPart;
 }
 // Empty tab bodies are only anchors for tab state; the actual dynamic UF group
 // stays together in the common container, immediately before these anchors.
 uf.element.classList.add("pqBandUnfold");
 const ufSum=group("Unfolded Band Sum");useOld(ufSum,P("unfold","sum"));
 conditional(ufSum,P("unfold","sum"),"Load at least two unfolded-band tables to create a sum.");
 conditional(unfold,uf.common,"Load an unfolded-band file to enable the source and display controls.");
 for(const [tab,id,name] of [["map","ufIntensitySection","intensity map"],["scatter","ufScatterSection","scatter"]]){
  const target=$(id),hint=note(uf.common,"Choose "+name+" or both in Mode to display its settings.");hint.dataset.bandPart=tab;hint.classList.add("pqBandConditionalHint");
  const check=()=>{hint.hidden=unfold.classList.contains("hidden")||!target.classList.contains("hidden");};
  new MutationObserver(check).observe(target,{attributes:true,attributeFilter:["class"]});new MutationObserver(check).observe(unfold,{attributes:true,attributeFilter:["class"]});check();
 }

 const analysis=group("Analysis");
 for(const [id,tab,title] of [["gapPanel","gap","Band gap"],["dosIntPanel","dos","DOS / PDOS integration"],["energyZeroPanel","energy","Energy shift"]]){
  const n=$(id);if(n){useDynamicFrame(n,P("analysis",tab),title);if(tab!=="energy")conditional(n,P("analysis",tab),tab==="gap"?"Load a band file to analyze its gap.":"Load a DOS or PDOS file to integrate.");}
 }
 function useDynamicFrame(n,p,title){n.classList.add("pqBandDynamicFrame");n.dataset.bandTitle=title;p.append(n);}
 const mouse=$("mousePanel");useDynamicFrame(mouse,P("mouse","mouse"),"Cursor");note(P("mouse","mouse"),"Click the Selection Panel icon to review marked points.");
 const zoom=$("zoom");if(zoom){const l=zoom.closest("label");l.classList.remove("iconSelect");l.querySelector("svg")?.remove();l.prepend(document.createTextNode("Zoom mode"));P("mouse","mouse").append(l);}
 button(P("mouse","mouse"),"clearM","Clear marks");
 const graph=group("Graph Details");
 for(const g of graph.querySelectorAll(":scope>.grid")){
  const sec=g.querySelector(':scope>.section')?.textContent||"";
  let tab=sec.includes("Band+DOS")?"shared":sec.includes("Band")?"band":"dos";
  for(const n of [...g.children]){
   if(!n.classList.contains("subgrp"))continue;
   const t=titleOf(n);
   const e=sec.includes("Colors/Font")?"appearance":/grid|zero line/i.test(t)?"grid":/legend|^label$/i.test(t)?"legend":"axes";
   const target=e==="appearance"?(/colors/i.test(t)?"colors":"font"):tab;
   const p=P(e,target);if(p)frame(p,t,n);
  }
 }
 const img=P("export","image");const png=$("pngScale");if(png)img.append(png.closest("label")||png);
 for(const [id,title] of [["exportPNG","PNG – combined view"],["exportBandPNG","PNG – band"],["exportDosPNG","PNG – DOS"]])button(img,id,title);
 const cfg=button(P("export","config"),"exportCfg","Export config JSON");cfg.classList.remove("iconBtn");proxy(P("export","config"),"importF","Load config JSON");
 const m=$("msg");if(m){m.classList.add("pqLineStatus");m.setAttribute("role","status");P("status","latest").append(m);}
 // Preserve residual legacy IDs, but do not present their obsolete collapse UI.
 for(const g of legacy){if(g.parentElement===panel)g.classList.add("pqBandLegacyResidual");}
 // Persistent display switches use the same native inputs, separate
 // from detailed styling, as in the shared C1 inspector.
 for(const [plugin,sets] of [
  ["grid",[["shared",[["yGrid","Y grid"],["zeroLineShow","Y zero"]]],["band",[["bGrid","Band X grid"],["bYGrid","Band Y grid"],["bZeroLineShow","Band Y zero"]]],["dos",[["dGrid","DOS X grid"],["dYGrid","DOS Y grid"],["dZeroLineShow","DOS X zero"],["dYZeroLineShow","DOS Y zero"]]]]],
  ["legend",[["band",[["bLegendShow","Band legend"],["bPanelLabelShow","Band label"]]],["dos",[["dLegendShow","DOS legend"],["dPanelLabelShow","DOS label"]]]]]
 ]){
  const strip=make("div","pqFramedVisibility pqLineVisibility pqBandVisibility");
  for(const [tab,controls] of sets){
   const g=make("div","pqBandDisplayToggles");g.dataset.bandPart=tab;strip.append(g);
   for(const [id,title] of controls){
    const checkbox=$(id),label=checkbox?.closest("label");if(!label||label.querySelectorAll("input,select").length!==1)continue;
    for(const text of [...label.childNodes])if(text.nodeType===3)text.remove();
    label.prepend(document.createTextNode(title));g.append(label);
   }
  }
  map.get(plugin).common.append(strip);
 }
 // Separate label visibility switches from native compound text controls.
 for(const [id,axis] of [["bxlS","X"],["bylS","Y"],["dxlS","X"],["dylS","Y"]]){
  const checkbox=$(id),parent=checkbox?.closest("label");if(!parent||parent.querySelectorAll("input,select").length<2)continue;
  const row=make("label",null,"Show "+axis+" label");parent.before(row);row.append(checkbox);
 }
 // Convert labeled controls into single-row compact shared controls without
 // changing element identity, handlers or conditional classes.
 for(const e of entries){
  for(const label of e.element.querySelectorAll("label")){
   if(label.closest(".sumList,.vis,.mgrRow") )continue;
   const fields=[...label.querySelectorAll(":scope>input,:scope>select,:scope>textarea,:scope>.iconSelect")];
   if(!fields.length||fields.some(f=>f.type==="hidden"||f.type==="file"))continue;
   const raw=[...label.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(" ").trim();
   if(!raw)continue;
   for(const n of [...label.childNodes])if(n.nodeType===3)n.remove();
   const title=make("span","pqLineCaption",raw),editor=make("span","pqLineEditor");editor.append(...label.childNodes);
   label.append(title,editor);label.classList.add("pqLineRow");
   const primary=fields[0];if(!primary.getAttribute("aria-label"))primary.setAttribute("aria-label",raw);
   if(fields.length===1&&primary.type==="checkbox"){label.classList.add("pqLineCheck");primary.after(make("span","pqFramedToggle"));}
   if(fields.length===1&&primary.type==="range")label.classList.add("pqLineRange");
   if(fields.length>1)label.classList.add("pqBandCompound");
   // Primary visibility and sync switches remain available in every detail level.
   const id=primary.id||"";
   const level=fields.some(f=>f.type==="checkbox")?0:/dashlength|gaplength|dotlength|minor|tickdec|legendw|legendh|legendpad|legendpos|boxalpha|mapkgrid|mapeg|mapkmin|mapkmax|mapemin|mapemax|gamma|power/i.test(id)?2:/fontsize|tickstep|dash/i.test(id)?1:0;
   label.dataset.pqDetail=String(id==="uiFontSize"?0:level);
   const next=label.nextElementSibling;
   if(next?.classList.contains("helpBtn")&&!next.classList.contains("ufSrc")){title.append(next);}
  }
  for(const n of e.element.querySelectorAll(".subgrp,.ufSubsec,.analysisBlock")){
   n.classList.remove("subgrpCollapsed","analysisCollapsed","ufSubsecCollapsed","gdSecHidden");
   n.classList.add("pqBandOpenFrame");
   const head=n.querySelector(":scope>.subTitle,:scope>.analysisSection,:scope>.ufSubsecHead");
   if(head){for(const nd of head.childNodes)if(nd.nodeType===3)nd.textContent=nd.textContent.replace(/^\s*[<\[]|[>\]]\s*$/g,"");head.addEventListener("click",ev=>{if(!ev.target.closest("button,input,select")){ev.preventDefault();ev.stopImmediatePropagation();}},true);}

  }
  for(const n of e.element.querySelectorAll("input[id],select[id],textarea[id],button[id]")){
   const label=n.closest("label"),level=+(n.closest("[data-pq-detail]")?.dataset.pqDetail||0),tab=e.tabs.find(t=>t.element.contains(n))?.id||n.closest("[data-band-part]")?.dataset.bandPart;
   if(n.type==="hidden"||n.type==="file"||n.classList.contains("grpToggle")||n.closest(".pqBandOldGroup>h4"))continue;
   e.search.push({id:n.id,node:n,label:n.getAttribute("aria-label")||label?.querySelector(".pqLineCaption")?.textContent||n.textContent.trim()||n.id,tab,level});
  }
 }
 // Keep the Fallback file input itself hidden; Open uses the native File Picker.
 return entries;
}
