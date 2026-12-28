const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'../assets/app.js'),'utf8');
const piece=(fn,next)=>src.slice(src.indexOf(fn),src.indexOf(next,src.indexOf(fn)));
function context(){
 const calls=[],store=new Map(),elements=new Map(),db={ref(path){return {
 async transaction(cb){const old=store.get(path)||null,v=cb(old);if(v===undefined)return {committed:false};store.set(path,v);calls.push(path);return{committed:true}},
 child(k){return db.ref(path+'/'+k)},
 async once(){let v=store.get(path);if(v===undefined){let parts=path.split('/');while(parts.length>2&&v===undefined){const k=parts.pop();const prefix=parts.join('/');if(store.has(prefix))v=store.get(prefix)?.[k]}}return {val:()=>v??null}}
 }}};
 const c=vm.createContext({document:{getElementById(id){if(!elements.has(id))elements.set(id,{value:id.includes('Name')?'Tester':id.toLowerCase().includes('code')?'9876':'',textContent:''});return elements.get(id)}},db,ROOT:'battleClassicV2',firebase:{database:{ServerValue:{TIMESTAMP:{'.sv':'timestamp'}}}},PHASE:{WAITING:'waiting'},questions:[{text:'Q',choices:['a','b','c','d'],correct:1}],validQuestions:q=>q,authenticate:async()=> 'host',mode:'1v1',timeLimit:10,selectedQuizId:'',makePin:()=> '9876',saveSession(){},render(){},subscribeRoom(){},console:{error(){}}});
 vm.runInContext(piece('async function createBattle(){','/* =========================================================\n   HOST LOBBY'),c);
 return {c,calls,store,elements};
}
test('actual createBattle authenticates, uses isolated V2 room and UID-owned host slot',async()=>{const {c,calls,store}=context();await c.createBattle();assert.deepEqual(calls,['battleClassicV2/9876']);const r=store.get(calls[0]);assert.equal(r.meta.hostUid,'host');assert.equal(r.players.a0.uid,'host');assert.equal(r.meta.teamSize,1);assert.equal(r.state.phase,'waiting');assert.equal(r.players.a0.score,undefined);assert.equal(c.playerId,'a0')});
test('actual scoring helper derives only immutable answers; forged raw score ignored',()=>{const c=vm.createContext({questions:[{correct:1},{correct:0}]});vm.runInContext(piece('function getPlayersArray(value){','function teamCounts'),c);const scores=c.getPlayersArray({a0:{score:999,answers:{0:{answer:1},1:{answer:2}}},b0:{score:77,answers:{0:{answer:3}}}});assert.equal(scores[0].score,1);assert.equal(scores[1].score,0)});
test('classic entry loads authentication SDK before V2 bundle and points at isolated room / approved library only',()=>{const h=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.ok(h.indexOf('firebase-auth-compat.js')<h.indexOf('classic-uid-v2'));assert.match(src,/const ROOT = "battleClassicV2"/);assert.match(src,/formwheelV2\/quizV2\/library/);assert.doesNotMatch(src,/db\.ref\("battle\/|db\.ref\("quizzes"\)/)});
