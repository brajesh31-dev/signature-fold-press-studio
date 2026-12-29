import {
  impose,reading,locate,createBench
}
from "./model.mjs";
const $=id=>document.getElementById(id),initial=location.hash==="#four"?4:location.hash==="#twentyfour"?24:12,
bench=createBench(initial);
let sheet=1,readPair=1,side="front",lookup=1,mode="sheet";
function opts(el,n,value){
  el.replaceChildren();
  for(let i=1;
  i<=n;
  i++){
    const o=document.createElement("option");
    o.value=String(i);
    o.textContent=i;
    el.append(o);
  }
  el.value=String(value);
}
function render(message){
  const n=bench.count,register=impose(n);
  sheet=Math.min(sheet,register.length);
  readPair=Math.min(readPair,n/2);
  lookup=Math.min(lookup,n);
  const pair=mode==="sheet"?register[sheet-1][side]:reading(n)[readPair-1];
  $("pair-label").textContent=mode==="sheet"?"Sheet":"Sequential pair";
  opts($("pair"),mode==="sheet"?register.length:n/2,mode==="sheet"?sheet:readPair);
  $("side").value=side;
  $("side").disabled=mode!=="sheet";
  $("flip").disabled=mode!=="sheet";
  $("pair-title").textContent=mode==="sheet"?"Sheet "+sheet+" / "+side:"Sequential pair "+readPair;
  for(const [i,id] of ["left","right"].entries()){
    const v=pair[i];
    $(id).dataset.page=String(v);
    $(id).dataset.motif=String(v%4);
    $(id+"-number").textContent=v;
    $(id+"-label").textContent="Fictional page "+v;
  }
  $("pages").textContent=n;
  $("sheets").textContent=register.length;
  $("coverage").textContent=new Set(register.flatMap(s=>[...s.front,
  ...s.back])).size+" / "+n;
  $("history").textContent=bench.depth;
  $("undo").disabled=!bench.depth;
  opts($("lookup"),n,lookup);
  const loc=locate(n,lookup);
  $("location").textContent="Page "+lookup+" · sheet "+loc.sheet+" / "+loc.side+" / "+loc.position;
  $("rows").replaceChildren();
  for(const s of register){
    const tr=document.createElement("tr");
    for(const [k,v] of [s.sheet,s.front.join(" / "),s.back.join(" / ")].entries()){
      const td=document.createElement(k===0?"th":"td");
      if(k===0)td.scope="row";
      td.textContent=v;
      tr.append(td);
    }
    $("rows").append(tr);
  }
  $("status").textContent=message;
}
function sync(){
  $("count").value=String(bench.count);
}
$("count").addEventListener("change",()=>{
  $("status").textContent="Draft changed. Apply count.";
});
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const changed=bench.apply($("count").value);
  sync();
  render(changed?"Count applied.":"No change.");
});
$("undo").addEventListener("click",()=>{
  bench.undo();
  sync();
  render("Previous count restored.");
});
$("reset").addEventListener("click",()=>{
  bench.reset();
  sheet=readPair=lookup=1;
  side="front";
  mode="sheet";
  $("mode").value=mode;
  sync();
  render("Opening register restored.");
});
$("mode").addEventListener("change",()=>{
  mode=$("mode").value;
  render("View selected.");
});
$("pair").addEventListener("change",()=>{
  if(mode==="sheet")sheet=Number($("pair").value);
  else readPair=Number($("pair").value);
  render("Pair selected.");
});
$("side").addEventListener("change",()=>{
  side=$("side").value;
  render("Side selected.");
});
$("flip").addEventListener("click",()=>{
  side=side==="front"?"back":"front";
  render("Side flipped.");
});
$("lookup").addEventListener("change",()=>{
  lookup=Number($("lookup").value);
  render("Page located.");
});
sync();
render("Opening register.");
