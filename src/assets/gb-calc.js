/* Guild Boss reward calculator + reward tables. Needs window.GBDATA (gb-data.js). */
(function(){
var D=window.GBDATA;if(!D)return;
var L=D.levels,N=D.names,ORDER=[2,1,203,202,3001,3002,1201,1202,3040,74,3045],DAYS=30;
var KEY="gbcalc.v1";
function fmtDmg(n){if(n>=1e9)return +(n/1e9).toFixed(n%1e9?1:0)+"B";if(n>=1e6)return +(n/1e6).toFixed(n%1e6?1:0)+"M";return +(n/1e3).toFixed(0)+"K"}
function band(b){return b.max<0?fmtDmg(b.min)+"+":fmtDmg(b.min)+" – "+fmtDmg(b.max)}
function fmt(n){if(n>=1e6)return +(n/1e6).toFixed(n>=1e7?1:2)+"M";if(n>=1e4)return +(n/1e3).toFixed(n>=1e5?0:1)+"K";if(n>=100||n===Math.round(n))return Math.round(n).toLocaleString();return n.toFixed(n<1?2:1)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function icon(id){var i=el("img","gbi");i.src="/img/gb/"+id+".webp";i.alt=N[id];i.title=N[id];i.loading="lazy";i.width=32;i.height=32;return i}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}

/* ---------- calculator ---------- */
var box=document.getElementById("gbcalc");
if(box){
  var st=load()||{card:false,att:[{lv:1,b:3},{lv:1,b:3},{lv:1,b:3}]};
  var rowsEl=el("div","gbrows"),resEl=el("div","gbres");
  var top=el("div","gbtop");
  var lab=el("label","gbtog"),cb=el("input");cb.type="checkbox";cb.checked=!!st.card;
  lab.append(cb,el("span","","Monthly Card (+1 stamina)"));
  var stam=el("span","gbstam");top.append(lab,stam);
  box.append(top,rowsEl,resEl);
  cb.onchange=function(){st.card=cb.checked;draw()};
  function rowUI(i){
    var a=st.att[i],r=el("div","gbrow");
    r.appendChild(el("span","gbn","#"+(i+1)));
    var sl=el("select","gbsel");sl.setAttribute("aria-label","Attack "+(i+1)+" Guild Boss level");
    L.forEach(function(l){var o=el("option","","Guild Boss "+l.lv);o.value=l.lv;sl.appendChild(o)});sl.value=a.lv;
    var sb=el("select","gbsel");sb.setAttribute("aria-label","Attack "+(i+1)+" damage");
    function fillB(){sb.innerHTML="";var lv=L[a.lv-1];var o=el("option","","Under "+fmtDmg(lv.bands[0].min)+" (no reward)");o.value=-1;sb.appendChild(o);
      lv.bands.forEach(function(b,j){var o=el("option","",band(b)+" damage");o.value=j;sb.appendChild(o)});sb.value=a.b}
    fillB();
    var gain=el("span","gbgain");
    sl.onchange=function(){a.lv=+sl.value;fillB();calc()};sb.onchange=function(){a.b=+sb.value;calc()};
    r.append(sl,sb,gain);r._gain=gain;return r}
  var rows=[];
  function draw(){var n=st.card?3:2;stam.textContent=n+" stamina / day";rowsEl.innerHTML="";rows=[];
    for(var i=0;i<n;i++){var r=rowUI(i);rows.push(r);rowsEl.appendChild(r)}calc()}
  function calc(){save(st);var n=st.card?3:2,fix={},rnd={};
    for(var i=0;i<n;i++){var a=st.att[i],g=rows[i]._gain;g.innerHTML="";
      if(a.b<0){g.textContent="—";continue}
      var b=L[a.lv-1].bands[a.b],dia=0;
      b.fix.forEach(function(f){fix[f[0]]=(fix[f[0]]||0)+f[1];if(f[0]===2)dia=f[1]});
      b.rnd.forEach(function(r){rnd[r[0]]=(rnd[r[0]]||0)+r[1]*r[2]/100});
      g.append(icon(2),el("b","","+"+dia))}
    resEl.innerHTML="";
    var tb=el("table","gbt"),hd=el("tr");["Reward","Daily","Monthly (30 days)"].forEach(function(h){hd.appendChild(el("th","",h))});tb.appendChild(hd);
    var any=false;
    ORDER.forEach(function(id){var f=fix[id]||0,r=rnd[id]||0;if(!f&&!r)return;any=true;
      var tr=el("tr",id===2?"gbhi":"");var td=el("td","gbit");td.append(icon(id),el("span","",N[id]));tr.appendChild(td);
      var d=f+r,dd=el("td","",(r?"≈ ":"")+fmt(d)),mm=el("td","",(r?"≈ ":"")+fmt(d*DAYS));
      if(r&&!f){dd.title=mm.title="Average – random drop"}
      tr.append(dd,mm);tb.appendChild(tr)});
    if(!any){resEl.appendChild(el("p","gbnote","Pick a damage range to see your rewards."));return}
    resEl.appendChild(tb);
    resEl.appendChild(el("p","gbnote","Rewards arrive in your Reward Box at 02:00 (UTC+0) the next day. “≈” items are random drops, shown as the average you can expect over time."))}
  draw();
}

/* ---------- reward tables ---------- */
var tbx=document.getElementById("gbtables");
if(tbx){
  var tabs=el("div","gbtabs"),body=el("div","gbtbody");tbx.append(tabs,body);
  function show(k){[].forEach.call(tabs.children,function(b,j){b.classList.toggle("on",j===k)});body.innerHTML="";var lv=L[k];
    body.appendChild(el("p","gbcap","Damage cap per challenge: "+fmtDmg(lv.cap)+" · Raid unlocks once a single challenge reaches it."));
    lv.bands.forEach(function(b){var r=el("div","gbband");r.appendChild(el("div","gbbl",band(b)));var w=el("div","gbitems");
      b.fix.forEach(function(f){var c=el("span","gbchip");c.append(icon(f[0]),el("b","",fmt(f[1])));c.title=N[f[0]];w.appendChild(c)});
      b.rnd.forEach(function(x){var c=el("span","gbchip gbr");c.append(icon(x[0]),el("b","",x[2]+"%"));c.title=N[x[0]]+" – "+x[2]+"% chance";w.appendChild(c)});
      r.appendChild(w);body.appendChild(r)})}
  L.forEach(function(l,k){var b=el("button","","Boss "+l.lv);b.type="button";b.onclick=function(){show(k)};tabs.appendChild(b)});
  show(0);
}
})();
