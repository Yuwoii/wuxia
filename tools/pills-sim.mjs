// Heat game of 5-pills.md. node pills-sim.mjs
const TICK=1/60;
export const FIRE={tea:[1.0,.8],soot:[1.15,.68],plum:[.88,.95]};
export const DRAG=2;
export const PHASE={W:{at:.36,half:.14,wob:.05,rate:1.6},M:{at:.76,half:.14,wob:.04,rate:3.2},B:{at:.14,half:.14,wob:0,rate:0}};
export const SETS=[{n:3,time:4.2,k:1,arrive:2},{n:2,time:3.9,k:.85,arrive:1.6},{n:2,time:3.6,k:.62,arrive:1.2},{n:2,time:3.3,k:.42,arrive:.65}];
export const TRAVEL=.5, CRACK=+(process.env.C||24), CLEAN=6;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r());
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
export const SCORES={turtle:'WMWMBWMBW',thunder:'MWMBMMWBM',bone:'WWMBWMMBW',heart:'WBWWMBWMB',brush:'MBWMWBMWM',blood:'MMWMBMWBM',nine:'WMBWMBWMB'};
function brew(ctl,score,fire,seed,mercy=0){
  const rnd=rngOf(seed),[up,down]=FIRE[fire];
  let h=.1,v=0,whole=100+mercy,fed=false,sw=0,bank=0,turn=0,from=.1,hist=[],noise=0,flips=0,t0=0;
  for(let s=0;s<4;s++){const S=SETS[s];
    if(s>0&&whole<ctl.dare[s-1])return{bank,whole,flips,T:t0,why:'open'};
    if(s>0){h=from;v=0;}   // the fire rests at the bank, player resumes from there
    for(let i=0;i<S.n;i++,turn++){const P=PHASE[score[turn]],ph=rnd()*6.283;let clean=true;const slip=gauss(rnd)*(ctl.slip||0);
      const mark=t=>from+(P.at-from)*smooth(t/TRAVEL)+P.wob*Math.sin(ph+t*P.rate*2)*smooth(t/TRAVEL);
      const nextP=turn+1<9&&i+1<S.n?PHASE[score[turn+1]]:null;
      const half=P.half*S.k;
      for(let t=0;t<S.time;t+=TICK){t0+=TICK;
        const m=mark(t);
        hist.push([h,v,m]);
        const d=Math.round(ctl.delay/TICK);const lag=hist[Math.max(0,hist.length-1-Math.round(.1/TICK))];const [oh,ov,om]=hist[Math.max(0,hist.length-1-d)];
        noise+=(-noise*3)*TICK+gauss(rnd)*ctl.noise*Math.sqrt(6*TICK);
        // what the hand aims at: a delayed mark, or one it knows is coming
        let aim=om; if(ctl.know){const a=t+ctl.know+slip;aim=a>=S.time&&nextP?m+(nextP.at-m)*smooth((a-S.time)/TRAVEL):mark(Math.min(a,S.time));}
        sw+=TICK;
        const guess=(ctl.know?lag[0]:oh)+(ctl.know?lag[1]:ov)*ctl.lead+noise;
        const want=ctl.dumb?ctl.dumb(t0):guess<aim;
        if(want!==fed&&sw>ctl.hand){fed=want;sw=0;flips++;}
        v+=((fed?up:-down)-v*DRAG)*TICK;h+=v*TICK;if(h<0||h>1){h=h<0?0:1;v=0;}
        if(t>S.arrive){const off=Math.abs(h-m)-half;if(off>0){clean=false;whole-=CRACK*Math.min(2,.6+off/half)*TICK;}}
        if(whole<=0)return{bank:Math.max(0,bank-1),whole:0,flips,T:t0,why:'crack',turn};
      }
      from=mark(S.time); if(clean)whole=Math.min(100+mercy,whole+CLEAN);
    }
    bank=s+1;
  }
  return{bank,whole,flips,T:t0,why:'nine'};
}
export const HANDS={
  beginner:{delay:.30,lead:.12,noise:.055,hand:.16,know:0,dare:[60,60,60]},
  average:{delay:.22,lead:.25,noise:.04,hand:.12,know:0,dare:[50,50,50]},
  skilled:{delay:.20,lead:.3,noise:.045,hand:.1,know:.35,slip:.25,dare:[25,25,25]},
  'average, knows the score':{delay:.22,lead:.25,noise:.045,hand:.12,know:.35,slip:.3,dare:[50,50,50]},
  'skilled, blind to the score':{delay:.20,lead:.35,noise:.045,hand:.1,know:0,dare:[25,25,25]},
  'holds always':{delay:0,lead:0,noise:0,hand:0,know:0,dare:[1,1,1],dumb:()=>true},
  'taps evenly':{delay:0,lead:0,noise:0,hand:0,know:0,dare:[1,1,1],dumb:t=>t%.4<.17},
};
const names=['Slag','Rough','Fair','Fine','Perfect'];
const N=2100;
function table(mercy=0,only){for(const[k,c]of Object.entries(HANDS)){if(only&&!only.includes(k))continue;
  for(const f of ['tea','soot','plum']){const g=[0,0,0,0,0];let fl=0,T=0;
  for(let i=0;i<N;i++){const sc=Object.values(SCORES)[i%7];const r=brew(c,sc,f,i*7919+13,mercy);g[r.bank]++;fl+=r.flips;T+=r.T;}
  console.log(k.padEnd(28),f.padEnd(5),g.map((x,i)=>names[i]+' '+String(Math.round(x/N*100)).padStart(3)+'%').join('  '),' presses/s',(fl/T/2).toFixed(1),' s',(T/N).toFixed(0));}}}
if(process.argv[2]!=='quiet'){table();console.log('\nwith mercy 40');table(40,['beginner','average']);
console.log('\nall go on to nine whatever the cracks');for(const k of['beginner','average','skilled'])HANDS[k].dare=[1,1,1];table(0,['beginner','average','skilled']);}
