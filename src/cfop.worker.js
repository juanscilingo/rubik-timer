import { cfopCandidates } from './cfop-solver';
self.onmessage=event=>{try{self.postMessage({candidates:cfopCandidates(event.data)})}catch(error){self.postMessage({error:error.message||'Could not solve this cube.'})}};
