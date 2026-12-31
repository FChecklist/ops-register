// Fourth audit, head 0f8e742: random rectangles (open areas, stairs, lift, rooms) on three outlines; checks count, centre and names after each. Run: node <file> <checkout>
// Audit probe: runs the real engine.js and flow.js of PR head in Node with screen stubs. No browser.
const fs=require("fs"),vm=require("vm"),path=require("path");
const H=process.argv[2];
const E=require(path.join(H,"engine.js"));
const app=fs.readFileSync(path.join(H,"app.js"),"utf8");
const guided=app.match(/function guided\(p\)\{[\s\S]*?\n(?=function addWall)/)[0];
function make(){
  const c={E,Math,JSON,console,setTimeout:()=>{},L:{},document:null,
    stepNo:1,editing:false,msgs:[],view:{x:0,y:0,w:400},svg:{clientWidth:400,clientHeight:400}};
  c.document={activeElement:null,addEventListener:(t,f)=>(c.L[t]=c.L[t]||[]).push(f)};vm.createContext(c);
  vm.runInContext(`var D={fid:"f1",plan:E.empty(),openings:[],items:[],nextNo:{d:1,w:1,o:1},perFt:20,measured:false,photo:null,info:{floor:"Ground"},leaveOut:{Balcony:true,Terrace:true,"Open area":true,Garage:true,Verandah:true},floors:[]};
    var past=[],ids=1000,start=null,drag=null,showPhoto=true;
    const P=()=>D.plan,scale=()=>1,newId=()=>ids++,snapshot=()=>JSON.stringify(D),draw=()=>{},fit=()=>{},go=()=>{},toast=m=>msgs.push(m),confirm=()=>true,$=()=>({});
    const change=f=>{const b=snapshot();f();if(b!==snapshot())past.push(b);return true};
    const tol=()=>16;const doors=()=>D.openings.filter(o=>o.type==="door"&&E.openingPoint(P(),o));
    ${guided}
    ${fs.readFileSync(path.join(H,"flow.js"),"utf8")}
    ;this.Flow=Flow;this.D=D;Flow.start(D);
    this.state=()=>{const r=E.rooms(D.plan),g=E.gravity(r,f=>!!D.leaveOut[f.name]);return{faces:r.map(f=>(f.name||"(no name)")+":"+Math.round(f.area/400)),countedSqft:g&&Math.round(g.area/400),centre:g&&[+g.x.toFixed(1),+g.y.toFixed(1)]}};`,c);
  return c;
}
const P=(x,y)=>({x,y});
function corners(c,l){l.forEach(q=>c.Flow.tap(q));c.Flow.next();}
function stage(c,s){c.D.flow.at=s}
function path_(c,pts){const d=c.Flow.grab(pts[0]);for(let i=1;i<pts.length;i++)for(let n=1;n<=20;n++)c.Flow.move(d,P(pts[i-1].x+(pts[i].x-pts[i-1].x)*n/20,pts[i-1].y+(pts[i].y-pts[i-1].y)*n/20));c.Flow.drop(d);}
function keep(c){c.Flow.next()}
const add=c=>c.L.click.forEach(f=>f({target:{closest:s=>s==="[data-flow]"?{dataset:{flow:"add"}}:null}}));
const typeName=(c,n)=>c.L.input.forEach(f=>f({target:{matches:()=>true,value:n}}));
const show=(t,c)=>console.log(t,JSON.stringify(c.state()),c.msgs.join(" | "));
const rect=(x1,y1,x2,y2)=>[P(x1,y1),P(x2,y1),P(x2,y2),P(x1,y2),P(x1,y1)];
const house=()=>{const c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);return c};
const room=(c,name,...r)=>{stage(c,"rooms");path_(c,rect(...r));typeName(c,name);add(c)};
let seed=1;const rnd=n=>{seed=(seed*48271)%2147483647;return seed%n};
const OPEN=["Verandah","Balcony","Open area"];
const WALLS={rect:[P(0,0),P(400,0),P(400,300),P(0,300)],ell:[P(0,0),P(200,0),P(200,100),P(400,100),P(400,300),P(0,300)],u:[P(0,0),P(400,0),P(400,400),P(300,400),P(300,200),P(100,200),P(100,400),P(0,400)]};
const poly=pts=>{let a=0,x=0,y=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],k=p.x*q.y-q.x*p.y;a+=k;x+=(p.x+q.x)*k;y+=(p.y+q.y)*k});return{area:Math.abs(a/2),x:x/(3*a),y:y/(3*a)}};
const look=c=>vm.runInContext(`(()=>{const r=E.rooms(D.plan),g=E.gravity(r,f=>!!D.leaveOut[f.name]);return JSON.stringify({g,list:r.map(f=>({name:f.name,out:!E.inside(E.pointIn(f,r),D.flow.outer),area:f.area,net:f.net}))})})()`,c);
const kindset=(c,k)=>c.L.change.forEach(f=>f({target:{dataset:{flowkind:k},blur(){}}}));
const bad={};let runs=0,kept=0,refused=0;
for(let n=0;n<6000;n++){seed=n*7919+13;
 const wn=["rect","ell","u"][rnd(3)],W0=WALLS[wn],want=poly(W0);let c=make();corners(c,W0);const log=[wn];runs++;
 for(let s=0;s<6;s++){
  const what=rnd(4);let label,r;
  const g=v=>Math.round(v/25)*25;
  if(what===0){label=OPEN[rnd(3)];const side=rnd(4);const a=g(rnd(400)),w=g(50+rnd(350)),d=g(50+rnd(100));
    r=side===0?[a,-d,a+w,0]:side===1?[a,wn==="u"?400:300,a+w,(wn==="u"?400:300)+d]:side===2?[-d,a,0,a+w]:[-d,-d,400+d,(wn==="u"?400:300)+d];stage(c,"open");kindset(c,label)}
  else{const x=g(rnd(325)),y=g(rnd(225));r=[x,y,Math.min(400,x+g(50+rnd(300))),Math.min(300,y+g(50+rnd(250)))];
    if(what===1){label="Stairs";stage(c,"stairs")}else if(what===2){label="Lift";stage(c,"lift")}else{label="Room"+s;stage(c,"rooms")}}
  const before=c.msgs.length;if(label==="Stairs"||label==="Lift")path_(c,[P(r[0],r[1]),P(r[2],r[3])]);else path_(c,rect(...r));
  if(label.startsWith("Room"))typeName(c,label);
  keep(c);if(c.msgs.length>before){refused++;c.L.click.forEach(f=>f({target:{closest:q=>q==="[data-flow]"?{dataset:{flow:"skip"}}:null}}));if(c.D.flow.at!=="rooms"){}continue}
  kept++;log.push([label,...r].join(","));
  const t=JSON.parse(look(c));let why=null;
  if(!t.g||Math.abs(t.g.area-want.area)>1||Math.hypot(t.g.x-want.x,t.g.y-want.y)>.5)why="count/centre "+(t.g&&Math.round(t.g.area))+" want "+want.area;
  else if(t.list.some(f=>f.out&&!OPEN.includes(f.name)))why="outside not open";
  else if(t.list.some(f=>!f.out&&OPEN.includes(f.name)))why="inside named open";
  if(why){const k=why.replace(/[0-9]+/g,"#");bad[k]??={n:0,why,log:[...log]};bad[k].n++;if(log.length<bad[k].log.length)bad[k]={n:bad[k].n,why,log:[...log]};break}
 }}
console.log("runs",runs,"shapes kept",kept,"refused",refused,"violations",JSON.stringify(bad,null,1));
