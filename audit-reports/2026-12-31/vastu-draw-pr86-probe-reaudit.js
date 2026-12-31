// Audit probe: runs the real engine.js and flow.js of PR head in Node with screen stubs. No browser.
// In this file the labels R1 to R3 and Q1 to Q3 are probe cases; they are not the finding numbers of the report (Q1, Q2 = finding R1; P5 = finding R2).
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
let c=house();c.D.flow={at:"corners",corners:[P(0,0),P(400,0),P(400,300),P(200,100)]};vm.runInContext("past=[]",c);c.Flow.undo();console.log("R1 after reload, Undo on corners: corners left",c.D.flow.corners.length);
c=house();c.Flow.tap(P(1,1));vm.runInContext("tool=0",c);c.Flow.choose("door");c.Flow.tap(P(100,300));vm.runInContext("past=[]",c);c.click=a=>c.L.click.forEach(f=>f({target:{closest:s=>s==="[data-flow]"?{dataset:a}:null}}));c.click({flow:"del",id:String(c.D.openings[0].id)});console.log("R2 delete a door after reload: openings",c.D.openings.length);
c=make();[P(0,0),P(400,0),P(400,300),P(0,300)].forEach(q=>c.Flow.tap(q));c.D.plan.names=[{x:100,y:100,name:"Puja room"}];c.Flow.next();stage(c,"rooms");path_(c,rect(0,0,200,300));console.log("R3 names kept",JSON.stringify(c.D.flow.names));add(c);show("R3 after Next room without typing",c);
c=house();show("Q1 before",c);stage(c,"open");path_(c,rect(-30,-30,430,330));keep(c);show("Q1 narrow garden drawn round the whole house",c);
c=house();stage(c,"open");path_(c,rect(-60,0,460,360));keep(c);show("Q2 verandah round three sides, drawn as one box",c);
c=house();stage(c,"stairs");path_(c,[P(40,40),P(200,200)]);keep(c);show("Q3 stairs",c);room(c,"Living room",0,0,400,300);show("Q3 living room round the stairs",c);room(c,"Dining",250,0,400,300);show("Q3 then dining at the right",c);room(c,"Study",0,220,250,300);show("Q3 then study at the bottom",c);
// Finding R2 of the re-audit: the stairs name after rooms take most of a hall drawn round them.
c=house();stage(c,"stairs");path_(c,[P(20,20),P(200,200)]);keep(c);room(c,"Hall",0,0,400,300);room(c,"Dining",200,0,400,300);room(c,"Study",0,220,200,300);show("P5 stairs after hall, dining, study",c);
