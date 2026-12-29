// A tunnel may register before its temporary hostname is usable by DNS resolvers.
export async function probeTunnel(url, fetcher=fetch){
 const host=new URL(url).hostname;
 const dns=new URL('https://cloudflare-dns.com/dns-query');dns.searchParams.set('name',host);dns.searchParams.set('type','A');
 const response=await fetcher(dns,{headers:{accept:'application/dns-json'},signal:AbortSignal.timeout(4000)});
 if(!response.ok)throw new Error('DNS lookup failed');
 const answer=await response.json();
 if(answer.Status!==0||!answer.Answer?.some(item=>item.type===1))throw new Error('The tunnel address is still propagating');
 // This also tests the computer's ordinary DNS resolver and the whole HTTPS route.
 const scanner=await fetcher(url,{signal:AbortSignal.timeout(5000)});
 if(!scanner.ok||!(await scanner.text()).includes('Rubik Timer cube scanner'))throw new Error('The scanner is not reachable yet');
}
export async function waitForTunnel(url,{probe=probeTunnel,timeout=75000,interval=1500,now=Date.now,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))}={}){
 const deadline=now()+timeout;
 do{try{await probe(url);return}catch{}if(now()>=deadline)break;await sleep(interval)}while(now()<deadline);
 throw new Error('Cloudflare connected, but its temporary address could not be reached. Check your internet or DNS settings and try again.');
}
