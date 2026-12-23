// SPDX-License-Identifier: MPL-2.0
import {mountToolbar} from "./toolbar.js";
import {mountWelcome} from "./welcome.js";
const $=id=>document.getElementById(id);
export function mountBandViewport({shell,state,redraw,fit,apply}){
 const panel=$("controlPanel"),main=$("main"),stage=$("plotStage"),wrap=$("wrap");
 const welcome=mountWelcome({onTutorial:()=>window.PQVStartProductTour?.(),onOpen:()=>$("cpOpenFiles")?.click()});
 const toolbar=mountToolbar({onOpen:()=>$("cpOpenFiles")?.click(),onTutorial:()=>window.PQVStartProductTour?.(),onShortcuts:()=>$("shortcutsBtn")?.click(),openPanel(id,tab){state.showPanel=true;apply();shell.open(id,tab);}});
 const mobile=matchMedia("(max-width:760px)");
 // The initial plot auto-fits the remaining space; native explicit resizing
 // remains authoritative after split / plot handles have been dragged.
 let explicit=false,scheduled=0;
 try {const saved=JSON.parse(localStorage.getItem("pqv.plotLayout")||"null");explicit=!!(saved&&Number.isFinite(+saved.bw)&&Number.isFinite(+saved.dw));}catch(_){}
 const empty=document.createElement("div");empty.className="pqBandEmptyPlot";empty.setAttribute("role","note");empty.innerHTML="<strong>No band or DOS data loaded</strong><span>Open files or drop data into the viewer.</span>";stage.append(empty);
 const updateEmpty=()=>{empty.hidden=!!(state.band.length||state.dos.length||state.unfold.items.length);};updateEmpty();
 stage.addEventListener("pointerdown",e=>{if(e.target.closest("#split,.pqvPlotResizeHandle,.pqvFreePlotResizeHandle,[class*=PlotResize]"))explicit=true;},true);
 const fitNow=()=>{if(scheduled)return;scheduled=requestAnimationFrame(()=>{scheduled=0;if(!explicit)fit($("plots").clientWidth,$("plots").clientHeight);redraw();});};
 const plots=$("plots"),scrollHint=document.createElement("div");scrollHint.className="pqBandScrollHint";scrollHint.textContent="Swipe for DOS →";stage.append(scrollHint);
 const syncScrollHint=()=>{scrollHint.hidden=!(mobile.matches&&(state.layout.plotMode||"both")==="both"&&plots.scrollWidth>plots.clientWidth+4&&plots.scrollLeft<plots.scrollWidth-plots.clientWidth-4);};
 plots.addEventListener("scroll",syncScrollHint,{passive:true});
 const resize=new ResizeObserver(()=>{fitNow();syncScrollHint();});resize.observe(stage);resize.observe(plots);resize.observe(wrap);
 new MutationObserver(syncScrollHint).observe(wrap,{attributes:true,attributeFilter:["class","style"]});syncScrollHint();
 mobile.addEventListener("change",()=>{if(mobile.matches){state.showPanel=false;state.showMarks=false;apply();}fitNow();});
 if(mobile.matches){state.showPanel=false;state.showMarks=false;shell.showQuickAccess();}
 const status=$("msg");
 function statusUpdate(){
  const str=status.textContent.trim();updateEmpty();if(/^Loaded config:/m.test(str))explicit=true;
  if(/^Loaded /m.test(str)&&(state.band.length||state.dos.length||state.unfold.items.length||/Loaded config:/m.test(str))){welcome.imported();fitNow();}
  if(/^(Error in|Unsupported file extension)/m.test(str))welcome.update({error:str.split("\n").filter(v=>/^(Error in|Unsupported file extension)/.test(v)).join("; ")});
 }
 new MutationObserver(statusUpdate).observe(status,{childList:true,characterData:true,subtree:true});
 statusUpdate();const vs=$("vis");if(vs)new MutationObserver(updateEmpty).observe(vs,{childList:true,subtree:true});
 $("resetL")?.addEventListener("click",()=>{explicit=true;fitNow();});
 $("importF")?.addEventListener("change",()=>{explicit=true;});
 fitNow();apply();
 return{welcome,toolbar,fit:fitNow};
}
