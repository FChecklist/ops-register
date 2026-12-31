// Third audit, head f09483e. Run: node vastu-draw-pr86-probe-3.js <checkout of the head> [checkout of main]. V = rooms after a garden; T = compass at the main door.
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
// compass: the real doorInward() of compass.js, main door on the bottom wall
const compass=(dir,c)=>{const src=fs.readFileSync(path.join(dir,"compass.js"),"utf8").match(/function doorInward\(\)[\s\S]*?\n}/)[0];vm.runInContext(`var rooms=()=>E.rooms(D.plan),label=o=>"D"+o.no;${src};this.di=doorInward;`,c);return JSON.stringify(c.di())};
const door=c=>{const w=E.nearestWall(c.D.plan,P(100,300));c.D.openings.push({id:900,type:"door",no:1,wall:w.wall.id,t:w.t,width:3,height:7,main:true})};
c=house();door(c);console.log("T1 main door, no open area",compass(H,c));
stage(c,"open");path_(c,rect(0,300,250,380));keep(c);console.log("T2 verandah in front of the main door",compass(H,c));
c=house();door(c);stage(c,"open");path_(c,rect(-30,-30,430,330));keep(c);console.log("T3 garden all round",compass(H,c));
// same house drawn with plain walls, no flow (what the live 1.5.2 wall tool makes)
c=house();delete c.D.flow;const L=[[0,300,0,380],[0,380,250,380],[250,380,250,300]];L.forEach(([a,b,d,e])=>E.addWall(c.D.plan,P(a,b),P(d,e),6));E.setName(c.D.plan,E.rooms(c.D.plan).find(f=>E.inside(P(100,340),f.pts)),"Verandah");door(c);
console.log("T4 verandah drawn with plain walls",compass(H,c),process.argv[3]?"(live compass.js: "+compass(process.argv[3],c)+")":"");
c=house();stage(c,"open");path_(c,rect(-30,-30,430,330));keep(c);show("V1 garden all round",c);room(c,"Bedroom",0,0,200,150);show("V1 then ONE room",c);room(c,"Kitchen",200,0,400,150);show("V1 then a second room",c);
c=house();stage(c,"open");path_(c,rect(-30,-30,430,330));keep(c);stage(c,"stairs");path_(c,[P(40,40),P(140,140)]);keep(c);show("V2 garden all round then stairs",c);
c=house();stage(c,"open");path_(c,rect(-60,0,460,360));keep(c);room(c,"Bedroom",0,0,200,150);show("V3 three-sided verandah box then one room",c);
c=house();stage(c,"open");path_(c,rect(-30,-30,430,330));keep(c);stage(c,"open");path_(c,rect(100,300,300,330));keep(c);show("V4 garden all round then a second open area",c);
