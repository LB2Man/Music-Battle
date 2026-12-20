const fs=require('fs'),assert=require('assert')
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
global.location={hash:""};let elements={},document={querySelector:s=>elements[s]??={outerHTML:'<svg/>',style:{},close(){},showModal(){},querySelectorAll:()=>[]}},window={},alert=m=>{throw Error(m)}
eval(src+`
loading=false;render();assert(main.innerHTML.includes('Sign in with Google'));assert(!main.innerHTML.includes('Your Battles'))
user={uid:'a',displayName:'Test A',photoURL:'https://example.org/test'};render();assert(main.innerHTML.includes('Create Your First Battle'));settings(true);assert(modal.innerHTML.includes('Test A'));assert(modal.innerHTML.includes(user.photoURL))
let b={id:uid(),names:['A','B'],title:'First game',pics:[],base:[3,2],songs:[{like:true,p:1,title:'Song',artist:'Singer'}]}
data=[b];home();assert(main.innerHTML.includes('First game'));assert.deepEqual(scores(b),[3,3])
let changed,query,callback,unsub=false
let fake={auth:()=>({onAuthStateChanged:f=>changed=f}),firestore:()=>({collection:()=>({where:(...args)=>{query=args;return {onSnapshot:f=>{callback=f;return ()=>unsub=true}}}})}),initializeApp(){}}
global.firebase=fake;global.location={hash:''};document.createElement=()=>({});document.head={append:s=>s.onload()}
init().then(()=>{changed({uid:'a'});callback({docs:[{data:()=>b}]});let old=callback;assert(main.innerHTML.includes('First game'));changed({uid:'b'});assert(unsub);assert.deepEqual(query,['members','array-contains','b']);old({docs:[{data:()=>b}]});assert(!main.innerHTML.includes('First game'));callback({docs:[]});assert(main.innerHTML.includes('Create Your First Battle'));changed(null);assert(main.innerHTML.includes('Sign in with Google'));console.log('PASS')})
`)


