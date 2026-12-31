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
const U=[P(0,0),P(400,0),P(400,400),P(300,400),P(300,200),P(100,200),P(100,400),P(0,400)];
let c=make();corners(c,U);stage(c,"open");console.log("A U-house before",c.state());
path_(c,[P(0,400),P(400,400),P(400,460),P(0,460),P(0,400)]);keep(c);console.log("A after one verandah across the mouth",c.state(),c.msgs);
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);stage(c,"open");
path_(c,[P(0,300),P(250,300),P(250,380),P(0,380),P(0,300)]);keep(c);stage(c,"open");
path_(c,[P(150,300),P(400,300),P(400,360),P(150,360),P(150,300)]);keep(c);console.log("B two overlapping open areas (house 300 sqft)",c.state(),c.msgs);
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);stage(c,"stairs");
path_(c,[P(150,100),P(230,200)]);keep(c);console.log("C stairs placed",c.state());
stage(c,"rooms");path_(c,[P(0,0),P(300,0),P(300,300),P(0,300),P(0,0)]);
c.D.flow.at="rooms";
// type the name the same way the screen does
let c2=c;vm.runInContext("",c2);
console.log("C pending/msgs",c.msgs);
c=make();corners(c,[P(0,0),P(300,0),P(300,200),P(14,200)]);console.log("D closing side of a rectangle, last tap 14 px off:",c.D.flow.outer.map(q=>[q.x,q.y]),c.state());
const add=c=>c.L.click.forEach(f=>f({target:{closest:s=>s==="[data-flow]"?{dataset:{flow:"add"}}:null}}));
const typeName=(c,n)=>c.L.input.forEach(f=>f({target:{matches:()=>true,value:n}}));
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);stage(c,"stairs");path_(c,[P(150,100),P(230,200)]);keep(c);
console.log("E stairs",c.state().faces);
stage(c,"rooms");path_(c,[P(0,0),P(300,0),P(300,300),P(0,300),P(0,0)]);typeName(c,"Living room");add(c);
console.log("E after a room is drawn round the stairs",c.state(),c.msgs);
// gate only, ground floor
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);c.D.flow.cov=[0,1,2,3].map(()=>"1111111111");c.D.flow.ok=true;
c.D.openings.push({id:1,type:"window",gate:true,no:1,wall:c.D.plan.walls[0].id,t:.5,width:6,height:6});console.log("F ground floor with a gate only, Next says:",c.Flow.reason());
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);stage(c,"stairs");path_(c,[P(110,110),P(190,190)]);keep(c);
stage(c,"rooms");path_(c,[P(0,0),P(300,0),P(300,300),P(0,300),P(0,0)]);typeName(c,"Living room");add(c);
console.log("G centred stairs, then a room round them",c.state().faces);
// same place traced twice with the Door tool
c=make();corners(c,[P(0,0),P(400,0),P(400,300),P(0,300)]);
vm.runInContext("",c);c.L.change.forEach(f=>f({target:{dataset:{flowtool:"door"},blur(){}}}));c.Flow.tap(P(100,300));c.Flow.tap(P(100,300));console.log("H two taps with Door chosen:",c.D.openings.length,"doors");
