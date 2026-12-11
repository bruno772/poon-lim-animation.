import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

const sky = "#173b59";
const ink = "#182536";
const sea = "#126b83";

function Scene({children, background="#173b59"}) {
  return <AbsoluteFill style={{background,overflow:"hidden",fontFamily:"Arial,sans-serif"}}>{children}</AbsoluteFill>;
}
function Grain() {
  return <AbsoluteFill style={{opacity:.10,pointerEvents:"none",backgroundImage:"radial-gradient(#fff 0.7px,transparent .7px)",backgroundSize:"7px 7px"}}/>;
}
function Character({x=500,y=1000,scale=1,pose="sit"}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-42 80 Q-90 155 -80 230 M42 80 Q90 155 80 230" fill="none"/>
    <path d="M-55 20 Q-100 80 -70 150 L70 150 Q100 80 55 20Z" fill="#d8a56c"/>
    <ellipse cx="0" cy="-65" rx="76" ry="88" fill="#c88755"/>
    <path d="M-72 -80 Q-30 -160 55 -118 Q85 -95 72 -65 Q25 -95 -72 -50Z" fill="#182536"/>
    <path d="M-28 -55 q12 -10 24 0 M20 -55 q12 -10 24 0" fill="none" strokeWidth="8"/>
    <path d="M-18 -5 Q0 8 20 -5" fill="none" strokeWidth="7"/>
  </g>;
}
function Ocean({frame}) {
 const drift=interpolate(frame,[0,1800],[0,-500]);
 return <g>
  <rect width="1080" height="1920" fill="#153d58"/>
  {Array.from({length:18},(_,i)=><path key={i} d={`M0 ${950+i*58} Q270 ${900+i*58} 540 ${950+i*58} T1080 ${950+i*58}`} fill="none" stroke={i%2?"#2c8da0":"#66b5b5"} strokeWidth="8" opacity=".45" transform={`translate(${drift%160},0)`}/>)}
 </g>;
}
export const PoonLim = () => {
 const f=useCurrentFrame();
 const scene=Math.floor(f/300);
 const local=f%300;
 const fade=interpolate(local,[0,24,276,300],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const camera=interpolate(local,[0,300],[1,1.12],{easing:Easing.inOut(Easing.quad)});
 const titles=["O NAVIO FOI ATACADO","SOZINHO NO ATLÂNTICO","133 DIAS À DERIVA","A LUTA PELA SOBREVIVÊNCIA","TERRA À VISTA","RESGATADO NO BRASIL"];
 const subtitle=["1942. O marinheiro Poon Lim estava a bordo do Benlomond.","Ele conseguiu alcançar uma pequena balsa salva-vidas.","Sem comida ou água suficientes, cada dia era uma batalha.","Ele improvisou maneiras de pescar e coletar água da chuva.","Depois de meses no oceano, finalmente avistou a costa.","Em abril de 1943, pescadores brasileiros o encontraram."];
 return <Scene background={scene===0?"#172e43":scene===5?"#e1a66d":sky}>
  <AbsoluteFill style={{opacity:fade,transform:`scale(${camera})`}}>
   <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <defs><linearGradient id="water" x2="0" y2="1"><stop stopColor="#247b91"/><stop offset="1" stopColor="#092b48"/></linearGradient><radialGradient id="sun"><stop stopColor="#ffe4a0"/><stop offset="1" stopColor="#ed9561" stopOpacity="0"/></radialGradient></defs>
    {scene===0?<><rect width="1080" height="1920" fill="#243c50"/><path d="M0 1100 L1080 850 L1080 1920 L0 1920Z" fill="#101d2b"/><path d="M250 700 L820 700 L920 1100 L160 1100Z" fill="#b9a27c" stroke={ink} strokeWidth="22"/><path d="M540 200 L540 700 M540 240 L780 600 L540 600Z" fill="#e9d9b4" stroke={ink} strokeWidth="18"/><path d="M0 1300 Q280 1180 540 1320 T1080 1280" stroke="#ed9b69" strokeWidth="50" fill="none"/><Character x={550} y={930} scale={.9}/></>:
    <><rect width="1080" height="1920" fill={scene===5?"#e9ae73":"url(#water)"}/><Ocean frame={f}/>{scene===1||scene===2||scene===3?<><path d="M210 1080 L870 1080 L780 1290 L300 1290Z" fill="#b88754" stroke={ink} strokeWidth="20"/><path d="M540 850 L540 1080" stroke={ink} strokeWidth="18"/><Character x={540} y={1010} scale={.9}/></>:null}{scene===4?<><circle cx="820" cy="360" r="250" fill="url(#sun)"/><path d="M0 1200 Q280 1100 540 1200 T1080 1170 L1080 1920 L0 1920Z" fill="#276e70"/><path d="M680 1150 L760 700 L850 1150Z" fill="#315c4a"/></>:null}{scene===5?<><circle cx="820" cy="360" r="250" fill="url(#sun)"/><path d="M0 1000 Q300 900 1080 1010 L1080 1920 L0 1920Z" fill="#247d7d"/><path d="M160 1160 L900 1160 L820 1360 L260 1360Z" fill="#9a704b" stroke={ink} strokeWidth="18"/><Character x={520} y={1110} scale={.8}/></>:null}</>}
   </svg>
   <div style={{position:"absolute",top:150,left:70,right:70,color:"#fff",fontSize:58,fontWeight:900,letterSpacing:2,textShadow:"0 5px 18px #071827",textAlign:"center"}}>{titles[scene]}</div>
   <div style={{position:"absolute",bottom:190,left:90,right:90,color:"#fff",fontSize:36,lineHeight:1.35,textAlign:"center",textShadow:"0 3px 12px #071827"}}>{subtitle[scene]}</div>
  </AbsoluteFill><Grain/>
 </Scene>;
};
