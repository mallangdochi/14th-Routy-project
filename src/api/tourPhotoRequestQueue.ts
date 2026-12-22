/** Client-side only: one shared, bounded queue across photo hooks in this tab. */
type Job<T> = {
  active:()=>boolean;
  task:()=>Promise<T>;
  resolve:(value:T)=>void;
  reject:(reason:unknown)=>void;
  cancelled:T;
};
export function createTourPhotoRequestQueue<T>(options:{concurrency?:number;spacingMs?:number;slowSpacingMs?:number}={}){
  const concurrency=Math.max(1,options.concurrency??2);
  const spacingMs=options.spacingMs??1000;
  const slowSpacingMs=options.slowSpacingMs??2500;
  const jobs:Job<T>[]=[];
  let running=0,lastStartedAt=-Infinity,pauseUntil=0,slowUntil=0;
  let timer:ReturnType<typeof setTimeout>|undefined;
  const pump=()=>{
    if(timer!==undefined){clearTimeout(timer);timer=undefined;}
    // No queued request should start after its last consumer has gone away.
    for(let i=jobs.length-1;i>=0;i--){
      if(!jobs[i].active()){
        const [job]=jobs.splice(i,1);job.resolve(job.cancelled);
      }
    }
    if(!jobs.length||running>=concurrency)return;
    const now=Date.now();
    const gap=now<slowUntil?slowSpacingMs:spacingMs;
    const delay=Math.max(0,pauseUntil-now,lastStartedAt+gap-now);
    if(delay>0){timer=setTimeout(pump,delay);return;}
    const job=jobs.shift()!;
    running++;lastStartedAt=now;
    void Promise.resolve().then(()=>job.active()?job.task():job.cancelled).then(job.resolve,job.reject).finally(()=>{running--;pump();});
    if(jobs.length&&running<concurrency)pump();
  };
  return {
    run(task:()=>Promise<T>,active:()=>boolean,cancelled:T):Promise<T>{
      if(!active())return Promise.resolve(cancelled);
      return new Promise<T>((resolve,reject)=>{jobs.push({task,active,resolve,reject,cancelled});pump();});
    },
    pauseForLocalMinute(waitMs:number){
      const until=Date.now()+Math.max(1000,Math.min(waitMs,65_000))+250;
      pauseUntil=Math.max(pauseUntil,until);
      slowUntil=Math.max(slowUntil,pauseUntil+120_000);
      pump();
    },
    prune(){pump();},
  };
}
export type PhotoLimit={reason:string;waitMs:number};
export async function readPhotoLimit(response:Response):Promise<PhotoLimit>{
  // Only the explicitly identified local minute bucket is retryable.
  const raw=response.headers.get("Retry-After");
  const headerSeconds=raw?Number(raw):NaN;
  let body:Record<string,unknown>={};
  try{const value=await response.json();if(value&&typeof value==="object")body=value as Record<string,unknown>;}catch{/* Unknown 429 is never automatically retried. */}
  const reason=typeof body.quotaReason==="string"?body.quotaReason:"UNKNOWN";
  const bodySeconds=Number(body.retryAfterSeconds);
  const seconds=Number.isFinite(headerSeconds)&&headerSeconds>0?headerSeconds:Number.isFinite(bodySeconds)&&bodySeconds>0?bodySeconds:60;
  return {reason,waitMs:Math.max(1000,Math.min(seconds,86405)*1000)};
}
