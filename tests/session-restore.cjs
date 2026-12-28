const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'../assets/app.js'),'utf8');
const piece=src.slice(src.indexOf('async function restoreSession(){'),src.indexOf('/* =========================================================\n   브라우저',src.indexOf('async function restoreSession(){')));
function mock(read){let clear=0,c=vm.createContext({restoreFailed:false,loadSession:()=>({pin:'1234',playerId:'old',playerName:'x',role:'player'}),battleRef:()=>({once:read}),clearSession:()=>clear++,render(){},console:{error(){}}});vm.runInContext(piece,c);return {c,cleared:()=>clear}}
test('permission/network error preserves original local session and returns home with retry',async()=>{const {c,cleared}=mock(async()=>{throw Error('PERMISSION_DENIED')});await c.restoreSession();assert.equal(cleared(),0);assert.equal(c.restoreFailed,true);assert.equal(c.screen,'home')});
test('confirmed missing room clears stale session',async()=>{const {c,cleared}=mock(async()=>({exists:()=>false}));await c.restoreSession();assert.equal(cleared(),1);assert.equal(c.restoreFailed,false)});
