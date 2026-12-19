export function workerRequest(request){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./data-reset-worker.js',import.meta.url),{type:'module'});
  const fail=error=>{worker.terminate();reject(error);};
  worker.onmessage=({data})=>{
   worker.terminate();
   if(data.ok)resolve();
   else reject(Error(data.error??'Sicherheitsprüfung fehlgeschlagen.'));
  };
  worker.onerror=()=>fail(Error('Sicherheitsprüfung konnte nicht ausgeführt werden.'));
  worker.onmessageerror=()=>fail(Error('Sicherheitsdaten konnten nicht übertragen werden.'));
  try{worker.postMessage(request);}
  catch(error){fail(error);}
 });
}
