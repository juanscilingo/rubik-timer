import { solveCFOP } from './cfop-solver';
self.onmessage=event=>{try{self.postMessage({phases:solveCFOP(event.data)})}catch(error){self.postMessage({error:error.message||'Could not solve this cube.'})}};
