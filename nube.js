// Conecta la web con la base de datos compartida (Firestore).
{
const C=typeof firebaseConfig==='object'?firebaseConfig:{},q=new URLSearchParams(location.search).get('clave');
let k=q;try{if(q)localStorage.setItem('chapas-clave',q);else k=localStorage.getItem('chapas-clave')}catch{}
const ok=k&&/^[\w-]{8,80}$/.test(k);
if(ok)window.NUBE_ENLACE=location.origin+location.pathname+'?clave='+k;
window.NUBE_ERROR=!C.projectId||!C.apiKey?'Falta pegar los datos de Firebase en config.js, o están mal pegados.':!ok?'Este enlace está incompleto. Abre el enlace entero que te pasaron.':'';
const bad=e=>{throw{code:e.code==='permission-denied'?'invalid_argument':e.code||'unavailable'}};
const run=p=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n({code:'unavailable'}),15000))]).catch(bad);
let api=null;
if(!window.NUBE_ERROR)try{
  firebase.initializeApp(C);const sala=firebase.firestore().collection('salas').doc(k);
  api={doc:p=>{const[c,i]=p.split('/'),d=sala.collection(c).doc(i);return{get:()=>run(d.get()),set:x=>run(d.set(x)),update:x=>run(d.set(x,{merge:true})),delete:()=>run(d.delete())}},
    collection:c=>({onSnapshot:(f,e)=>sala.collection(c).onSnapshot({includeMetadataChanges:true},f,e)})};
}catch(e){window.NUBE_ERROR='Los datos de config.js no son correctos.'}
window.claude={use:async n=>n==='db'?api:null};
}
