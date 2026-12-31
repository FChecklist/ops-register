// Fourth audit, head 0f8e742: Edit plan moves an outer wall while a floor is still being traced. Run: node <file> <checkout of the head>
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
// Edit plan drags the right-hand outer wall (x=400) while the floor is still being traced, then tracing goes on.
const moveRight=(c,dx)=>{const w=E.nearestWall(c.D.plan,P(400,150)).wall,a=E.node(c.D.plan,w.a),b=E.node(c.D.plan,w.b);E.moveWall(c.D.plan,w.id,{a:{x:a.x,y:a.y},b:{x:b.x,y:b.y}},dx,0)};
let c=house();room(c,"Bedroom",0,0,300,300);moveRight(c,200);show("W6 outer wall moved out 10 ft (house is now 450 sqft)",c);room(c,"Kitchen",0,0,100,100);show("W6 then one more room traced",c);console.log("W6 names",JSON.stringify(c.D.plan.names.map(n=>n.name)));
