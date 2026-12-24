import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { EvidenceModal } from './components/EvidenceModal';
import { InterrogationPanel } from './components/InterrogationPanel';
import { DeductionPanel } from './components/DeductionPanel';
import { EvidenceBoard } from './components/EvidenceBoard';
import { AccusationPanel } from './components/AccusationPanel';
import { EndingPanel } from './components/EndingPanel';
import { SceneViewer } from './components/SceneViewer';
import { LandingPage } from './components/LandingPage';
import { HeaderControls } from './components/HeaderControls';
import { GuidedTutorial } from './components/GuidedTutorial';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { InvestigationSidebar } from './components/InvestigationSidebar';
import { ButtonShowcase } from './components/ButtonShowcase';
import '../assets/data.js';
const caseData = window.GAME_DATA;
import { GameProvider, useGame } from './game/context';
import { getGameStore } from './game/state';
import { selectPlaytestLog } from './game/playtest';
import { downloadPlaytestLog } from './services/playtestExport';
import './phase15.css';
import './phase16.css';
import './design/tokens.css';
import './design/materials.css';
import './design/motion.css';
import './design/phase17.css';
import './design/phase18-repair.css';
import './design/phase18-2-portraits.css';
import './design/phase19-telegram-chat.css';
import './design/phase20-layout.css';
import './design/phase22-system.css';
import './design/phase22-primitives.css';
import './design/phase22-showcase.css';
import './design/phase22-controls.css';
import './design/phase22-finishing.css';
import './design/phase23-motion.css';
import './design/phase23-showcase.css';
import './design/phase24-typography.css';
import './design/phase25-guide.css';
import './design/phase26-evidence-board.css';
import './design/phase27-deduction-victory.css';
import './design/phase28-gameplay-stability.css';

function StageHeading({ phase, title, copy }: {phase:string;title:string;copy:string}) {
  return <div className="view-head"><div><p className="kicker">{phase}</p><h2>{title}</h2><p>{copy}</p></div></div>;
}
function AppShell() {
  const {state,data}=useGame();
  const [archiveOpen,setArchiveOpen]=useState(false);
  const openArchive=()=>{setArchiveOpen(true);window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'paper'}}));};
  const closeArchive=()=>{setArchiveOpen(false);window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'paper'}}));};
  useEffect(()=>{if(!archiveOpen)return;const previous=document.activeElement as HTMLElement|null;const priorOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const closeButton=document.querySelector<HTMLElement>('.archive-drawer .icon-button');closeButton?.focus();const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape'){closeArchive();return;}if(event.key!=='Tab')return;const panel=document.querySelector<HTMLElement>('.archive-drawer');const items=panel?[...panel.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled),summary,[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null):[];if(!items.length)return;const first=items[0],last=items[items.length-1];if(event.shiftKey&&(document.activeElement===first||!panel?.contains(document.activeElement))){event.preventDefault();last.focus();}else if(!event.shiftKey&&(document.activeElement===last||!panel?.contains(document.activeElement))){event.preventDefault();first.focus();}};window.addEventListener('keydown',onKey);return()=>{window.removeEventListener('keydown',onKey);document.body.style.overflow=priorOverflow;previous?.focus?.();};},[archiveOpen]);
  useEffect(()=>{window.dispatchEvent(new CustomEvent('case:audio-scene',{detail:{view:state.started?state.view:'intro'}}));},[state.view,state.started]);
  useEffect(()=>{window.scrollTo(0,0);},[state.view,state.started,state.landingBoot]);
  useEffect(()=>{const button=document.getElementById('exportLogBtn');const exportLog=()=>{const payload=selectPlaytestLog(state);if(!payload){window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:'Nhật ký playtest đang tắt. Chỉ người đã đồng ý ghi nhận mới có thể xuất dữ liệu.'}}));return;}downloadPlaytestLog(payload);};button?.addEventListener('click',exportLog);window.addEventListener('case:playtest-export',exportLog);return()=>{button?.removeEventListener('click',exportLog);window.removeEventListener('case:playtest-export',exportLog);};},[state]);
  if(import.meta.env.DEV&&new URLSearchParams(window.location.search).get('ui')==='buttons')return <ButtonShowcase/>;
  const landing=!state.started || state.landingBoot;
  let stage:React.ReactNode=null;
  if(landing) stage=<LandingPage/>;
  else switch(state.view){
    case 'scene': stage=<section id="sceneView" className="view"><SceneViewer/></section>;break;
    case 'interrogate': stage=<section id="interrogateView" className="view"><StageHeading phase="Giai đoạn 2 · Thẩm vấn & đối chất" title="Bốn người có mặt hôm đó" copy="Hỏi từng người về quan hệ, thời gian biểu và bí mật riêng. Khi có vật chứng phù hợp, hãy dùng nút “Đưa bằng chứng” — lời khai và hiện vật mâu thuẫn chính là nơi sự thật lộ ra."/><InterrogationPanel/></section>;break;
    case 'board': stage=<section id="boardView" className="view"><EvidenceBoard/></section>;break;
    case 'deduction': stage=<section id="deductionView" className="view"><DeductionPanel/></section>;break;
    case 'accuse': stage=<section id="accuseView" className="view"><StageHeading phase="Giai đoạn 4 · Kết luận vụ án" title="Bạn buộc tội ai?" copy="Chọn đồng thời người gây án, cách thức và động cơ. Ba mảnh ghép này phải khớp nhau thành một lời giải duy nhất."/><div className="accuse-card">{data&&<AccusationPanel data={data}/>}</div></section>;break;
    case 'ending': stage=data&&<section id="endingView" className="view"><EndingPanel data={data}/></section>;break;
  }
  return <><HeaderControls onArchive={openArchive}/><main className="workspace"><section className="workspace-stage">{stage}</section></main>{archiveOpen&&<div className="archive-overlay" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)closeArchive();}}><aside className="archive-drawer glass-premium" role="dialog" aria-modal="true" aria-label="Sổ tay và kho vật chứng"><header><div><span>CASE FILE / 001</span><h2>Sổ điều tra</h2></div><button className="icon-button" aria-label="Đóng hồ sơ" onClick={closeArchive}>×</button></header><InvestigationSidebar/></aside></div>}{data&&<EvidenceModal data={data}/>}<GuidedTutorial/><AtmosphereLayer/></>;
}
const host=document.getElementById('reactAppShellRoot');
if(!host)throw new Error('Thiếu React application host');
createRoot(host).render(<React.StrictMode><GameProvider store={getGameStore()} data={caseData}><AppShell/></GameProvider></React.StrictMode>);
