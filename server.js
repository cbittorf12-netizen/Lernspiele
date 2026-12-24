const WebSocket = require("ws");
const { randomBytes } = require("crypto");
const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });
const rooms = new Map();
const W=900,H=540,PW=13,PH=104,BR=10;
function roomCode(){return randomBytes(3).toString("hex").toUpperCase()}
function fresh(){return {ball:{x:450,y:270,vx:6,vy:2.5},paddles:[218,218],scores:[0,0]}}
function send(ws,obj){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(obj))}
function broadcast(room,obj){room.players.forEach(p=>send(p.ws,obj))}
function serve(room,dir){room.state.ball={x:450,y:270,vx:dir*6,vy:(Math.random()-.5)*5};room.serve=40}
function step(room){if(room.players.length!==2)return;let s=room.state,b=s.ball;if(room.serve>0){room.serve--;return}
b.x+=b.vx;b.y+=b.vy;if(b.y<BR||b.y>H-BR){b.vy*=-1;b.y=Math.max(BR,Math.min(H-BR,b.y))}
for(let i=0;i<2;i++){let px=i===0?43:W-43;if((i===0&&b.vx<0||i===1&&b.vx>0)&&Math.abs(b.x-px)<BR+PW/2&&b.y>s.paddles[i]-BR&&b.y<s.paddles[i]+PH+BR){let rel=(b.y-(s.paddles[i]+PH/2))/(PH/2);b.vx=(i===0?1:-1)*Math.min(11,Math.abs(b.vx)*1.045);b.vy=rel*6.4;b.x=i===0?43+BR+PW/2:W-43-BR-PW/2}}
let winner=-1;if(b.x<-BR)winner=1;if(b.x>W+BR)winner=0;if(winner!==-1){s.scores[winner]++;if(s.scores[winner]>=room.target){broadcast(room,{type:"over",winner});room.players.forEach(p=>p.room=null);rooms.delete(room.code);return}serve(room,winner===0?1:-1)}
broadcast(room,{type:"state",state:s})}
wss.on("connection",ws=>{ws.on("message",raw=>{let msg;try{msg=JSON.parse(raw)}catch{return}
if(msg.type==="join"){let code=(msg.room||"").replace(/[^a-z0-9]/gi,"").slice(0,12).toUpperCase();if(!code)code=roomCode();let room=rooms.get(code);if(!room||room.players.length>=2){if(msg.room){send(ws,{type:"error",message:"Raum nicht verfügbar"});return}code=roomCode();room={code,players:[],state:fresh(),target:7,serve:0};rooms.set(code,room)}
ws.room=room;ws.index=room.players.length;room.players.push({ws});send(ws,{type:"side",index:ws.index});send(ws,{type:"joined",room:code});if(room.players.length===1)send(ws,{type:"waiting",room:code});if(room.players.length===2){room.target=Number(msg.target)||7;broadcast(room,{type:"start",target:room.target});broadcast(room,{type:"state",state:room.state})}}
if(msg.type==="input"&&ws.room){let r=ws.room;if(r.players.length!==2)return;let y=Number(msg.y);if(Number.isFinite(y))r.state.paddles[ws.index]=Math.max(0,Math.min(H-PH,y))}});ws.on("close",()=>{let r=ws.room;if(!r)return;r.players=r.players.filter(p=>p.ws!==ws);if(r.players.length===0)rooms.delete(r.code);else broadcast(r,{type:"waiting",room:r.code})})});
setInterval(()=>{for(const r of rooms.values())step(r)},1000/60);
console.log(`Pong Arena WebSocket server listening on ${PORT}`);