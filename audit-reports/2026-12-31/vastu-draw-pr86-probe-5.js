// Delta audit, head 6415eed: the normal step flow with the real planChanged (random actions), then hand edits of walls. Run: node <file> <checkout of the head>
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
    var centreNotice=false;const shape=p=>JSON.stringify([p.nodes,p.walls]);${app.match(/function planChanged\(old\)\{[\s\S]*?\n(?=\/\* round 28)/)[0]};const change=f=>{const b=snapshot();f();if(b!==snapshot()){planChanged(JSON.parse(b));past.push(b)}return true};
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
function path_(c,pts){const d=c.Flow.grab(pts[0]);if(!d)return;for(let i=1;i<pts.length;i++)for(let n=1;n<=20;n++)c.Flow.move(d,P(pts[i-1].x+(pts[i].x-pts[i-1].x)*n/20,pts[i-1].y+(pts[i].y-pts[i-1].y)*n/20));c.Flow.drop(d);}
function keep(c){c.Flow.next()}
const add=c=>c.L.click.forEach(f=>f({target:{closest:s=>s==="[data-flow]"?{dataset:{flow:"add"}}:null}}));
const typeName=(c,n)=>c.L.input.forEach(f=>f({target:{matches:()=>true,value:n}}));
const show=(t,c)=>console.log(t,JSON.stringify(c.state()),c.msgs.join(" | "));
const rect=(x1,y1,x2,y2)=>[P(x1,y1),P(x2,y1),P(x2,y2),P(x1,y2),P(x1,y1)];
const house=()=>{const c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);return c};
const room=(c,name,...r)=>{stage(c,"rooms");path_(c,rect(...r));typeName(c,name);add(c)};
const floorsSrc=fs.readFileSync(path.join(H,"floors.js"),"utf8").match(/const NUMBERS[\s\S]*?\nfunction normalize[^\n]*\n/)[0];
const reload=c=>{vm.runInContext(floorsSrc.replace("const NUMBERS","var NUMBERS")+";D=normalize(JSON.parse(JSON.stringify(D)));past=[]",c);c.D=vm.runInContext("D",c)};
const click=(c,a)=>{vm.runInContext("var future=[],travel=from=>{D=JSON.parse(from.pop())}",c);c.L.click.forEach(f=>f({target:{closest:q=>q==="[data-flow]"?{dataset:a}:null}}));c.D=vm.runInContext("D",c)};
const kindset=(c,k)=>c.L.change.forEach(f=>f({target:{dataset:{flowkind:k},blur(){}}}));
let seed=1;const rnd=n=>{seed=(seed*48271)%2147483647;return seed%n};
const WALLS=[[P(0,0),P(400,0),P(400,300),P(0,300)],[P(0,0),P(200,0),P(200,100),P(400,100),P(400,300),P(0,300)]];
let runs=0,acts=0;const ended={},seen={};
for(let n=0;n<4000;n++){seed=n*7919+13;let c=make();corners(c,WALLS[rnd(2)]);runs++;const log=[];
 for(let s=0;s<12;s++){
  const a=rnd(9),g=v=>Math.round(v/9)*9;let what;
  if(c.D.flow.at==="done"){ended[log.at(-1)]??=log.slice();break}if(!c.D.flow.outer)break;
  const x=g(rnd(325)),y=g(rnd(225)),x2=Math.min(400,x+g(50+rnd(250))),y2=Math.min(300,y+g(50+rnd(200)));
  if(a===0){what="open";stage(c,"open");kindset(c,["Verandah","Balcony","Open area"][rnd(3)]);path_(c,rect(x,300,x2,300+g(40+rnd(80))));keep(c)}
  else if(a===1){what="stairs";stage(c,"stairs");path_(c,[P(x,y),P(x2,y2)]);keep(c)}
  else if(a===2){what="room";stage(c,"rooms");path_(c,rect(x,y,x2,y2));typeName(c,"R"+s);keep(c)}
  else if(a===3){what="door";stage(c,"outer");c.Flow.choose("door");c.Flow.tap(P(g(rnd(400)),rnd(2)?300:0))}
  else if(a===4){what="undo";click(c,{flow:"undo"})}
  else if(a===5){what="reload";reload(c)}
  else if(a===6){what="back";click(c,{flow:"skip"})}
  else if(a===7){what="corners again";stage(c,"corners");c.Flow.next()}
  else{what="delete door";if(c.D.openings.length)click(c,{flow:"del",id:String(c.D.openings[0].id)})}
  acts++;log.push(what);seen[what]=(seen[what]||0)+1;
  if(c.D.flow.at==="done"){ended[what]??=log.slice();break}
 }}
console.log("normal flow: floors",runs,"actions",acts,JSON.stringify(seen));console.log("tracing ended unexpectedly:",JSON.stringify(ended));
// hand edits
const edit=(c,f)=>vm.runInContext(`{const was=snapshot();${f};if(was!==snapshot()){planChanged(JSON.parse(was));past.push(was)}}`,c);
const right='const w=E.nearestWall(D.plan,{x:400,y:150}).wall,a=E.node(D.plan,w.a),b=E.node(D.plan,w.b)';
let c=house();room(c,"Bedroom",0,0,300,300);edit(c,right+";E.moveWall(D.plan,w.id,{a:{x:a.x,y:a.y},b:{x:b.x,y:b.y}},200,0)");show("E1 wall out 10 ft: at="+c.D.flow.at,c);
c=house();room(c,"Bedroom",0,0,200,150);reload(c);edit(c,"E.addWall(D.plan,{x:300,y:0},{x:300,y:300},6)");show("E2 reload, then a wall drawn by hand: at="+c.D.flow.at,c);
c=house();stage(c,"open");path_(c,rect(0,300,200,380));keep(c);edit(c,"E.deleteWall(D.plan,D.plan.walls.at(-1).id)");show("E3 wall deleted: at="+c.D.flow.at,c);
c=house();room(c,"Bedroom",0,0,200,150);edit(c,'D.openings.push({id:999,type:"door",no:9,wall:D.plan.walls[0].id,t:.5,width:3,height:7,main:false})');console.log("E4 door added by hand: at="+c.D.flow.at);
