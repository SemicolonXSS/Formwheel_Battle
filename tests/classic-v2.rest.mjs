import {createMockUserToken} from '@firebase/util';
import assert from 'node:assert/strict';
const p='battleClassicV2/9877',h='host',g='guest',o='other',u=null;
const ref=(uid,path)=>({uid,path});
const req=async(r,method='GET',body)=>{const tok=r.uid?createMockUserToken({sub:r.uid,user_id:r.uid},'demo-classic-v2'):null;const res=await fetch('http://127.0.0.1:19421/'+r.path+'.json?ns=demo-classic-v2-default-rtdb'+(tok?'&auth='+encodeURIComponent(tok):''),{method,body:body===undefined?undefined:JSON.stringify(body),headers:{'content-type':'application/json'}});return {ok:res.ok,status:res.status,body:await res.text(),r,method}};
const get=r=>req(r),set=(r,v)=>req(r,'PUT',v),update=(r,v)=>req(r,'PATCH',v),serverTimestamp=()=>({'.sv':'timestamp'});let n=0;const yes=async x=>{const z=await x;assert.equal(z.ok,true,JSON.stringify(z));n++},no=async x=>{const z=await x;assert.equal(z.ok,false,JSON.stringify(z));n++};
const tv=serverTimestamp(),pl=(id,role,team)=>({uid:id,name:id,role,team,connected:true,joinedAt:tv,lastSeenAt:tv});
let room={meta:{hostId:'a0',hostUid:'host',hostName:'host',mode:'1v1',teamSize:1,timeLimit:10,quizId:'',questionCount:1,questions:[{text:'test',choices:['a','b','c','d'],correct:1}]},state:{phase:'waiting',round:-1,countdownEndsAt:0,roundStartedAt:0,roundEndsAt:0,resultEndsAt:0,updatedAt:tv},players:{a0:pl('host','host','A')}};
try{
await no(get(ref(u,p)));await yes(get(ref(h,p)));await no(set(ref(u,p),room));await no(set(ref(o,p),room));await yes(set(ref(h,p),room));await yes(get(ref(g,p)));
await no(set(ref(g,p+'/players/b1'),pl('guest','player','B')));await no(set(ref(h,p+'/players/b0'),pl('host','player','B')));
await yes(set(ref(g,p+'/players/b0'),pl('guest','player','B')));await no(set(ref(o,p+'/players/b0'),pl('other','player','B')));
await no(update(ref(g,p+'/players/a0'),{connected:false}));await yes(update(ref(g,p+'/players/b0'),{connected:false,lastSeenAt:tv}));await yes(update(ref(g,p+'/players/b0'),{connected:true,lastSeenAt:tv}));
let start={phase:'countdown',round:0,countdownEndsAt:Date.now()+3000,roundStartedAt:0,roundEndsAt:0,resultEndsAt:0,updatedAt:tv};await no(set(ref(g,p+'/state'),start));await yes(set(ref(h,p+'/state'),start));await no(get(ref(o,p)));await no(get(ref(u,p)));await yes(get(ref(g,p)));
let now=Date.now();await no(update(ref(h,p+'/state'),{phase:'playing',roundStartedAt:now,roundEndsAt:now+10000,updatedAt:tv}));
await new Promise(r=>setTimeout(r,3100));now=Date.now();await yes(update(ref(h,p+'/state'),{phase:'playing',roundStartedAt:now,roundEndsAt:now+10000,updatedAt:tv}));
const ans={answer:1,submitted:true,submittedAt:tv};await no(set(ref(g,p+'/players/a0/answers/0'),ans));await no(set(ref(g,p+'/players/b0/answers/1'),ans));await no(set(ref(g,p+'/players/b0/score'),100));await yes(set(ref(g,p+'/players/b0/answers/0'),ans));await no(set(ref(g,p+'/players/b0/answers/0'),{...ans,answer:2}));await no(set(ref(g,p+'/players/b0/answers/0'),null));
await no(update(ref(h,p+'/state'),{phase:'result',resultEndsAt:Date.now()+2200,updatedAt:tv}));await yes(set(ref(h,p+'/players/a0/answers/0'),ans));await yes(update(ref(h,p+'/state'),{phase:'result',resultEndsAt:Date.now()+2200,updatedAt:tv}));
await new Promise(r=>setTimeout(r,2300));await yes(set(ref(h,p+'/state'),{phase:'finished',round:0,finishedAt:tv,updatedAt:tv}));await no(set(ref(h,p),null));await no(set(ref(g,'battle/9876'),{}));const team='battleClassicV2/9878';await yes(set(ref(h,team),{...room,meta:{...room.meta,mode:'team',teamSize:4}}));
await no(set(ref(h,team+'/state'),{phase:'countdown',round:0,countdownEndsAt:Date.now()+3000,roundStartedAt:0,roundEndsAt:0,resultEndsAt:0,updatedAt:tv}));
for(const slot of ['a1','a2','a3','b0','b1','b2','b3']){const uid='test_'+slot;await yes(set(ref(uid,team+'/players/'+slot),pl(uid,'player',slot[0].toUpperCase())))}
await no(set(ref('ninth',team+'/players/b4'),pl('ninth','player','B')));
await no(set(ref(g,team+'/players/a1'),pl(g,'player','A')));
await no(set(ref('test_a1',team+'/players/b3'),pl('test_a1','player','B')));
await yes(set(ref(h,team+'/state'),{phase:'countdown',round:0,countdownEndsAt:Date.now()+3000,roundStartedAt:0,roundEndsAt:0,resultEndsAt:0,updatedAt:tv}));
console.log('PASS',n);
}finally{}
