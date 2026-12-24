import { useEffect, useRef, useState } from 'react';
import { InvestigationNavigation } from './InvestigationNavigation';
import { UtilityCenter } from './UtilityCenter';
import { useGame } from '../game/context';
import { disablePlaytestConsent, readPlaytestConsent, PLAYTEST_CONSENT_EVENT } from '../game/playtest';
import type { PlaytestConsent } from '../game/playtest';

type AudioPreferences={volMaster:string;volMusic:string;volAmbience:string;volSfx:string};
const defaults:AudioPreferences={volMaster:'80',volMusic:'55',volAmbience:'60',volSfx:'75'};
function loadAudioPreferences(){try{const saved=JSON.parse(localStorage.getItem('tach-tra-audio-v1')||'null');return{...defaults,...saved}}catch{return defaults}}
function readMuted(){try{return!!JSON.parse(localStorage.getItem('tach-tra-audio-v1')||'{}').muted}catch{return false}}
function readAtmosphere(){try{return localStorage.getItem('tach-tra-ambient-v1')!=='off'}catch{return true}}
export function HeaderControls({ onArchive }: { onArchive: () => void }) {
  const {gameplay,state}=useGame();const landing=!state.started||state.landingBoot;
  const [utilityOpen,setUtilityOpen]=useState(false),[prefs,setPrefs]=useState<AudioPreferences>(loadAudioPreferences),[muted,setMuted]=useState(readMuted),[effectsOn,setEffectsOn]=useState(readAtmosphere),[playtest,setPlaytest]=useState<PlaytestConsent|null>(readPlaytestConsent);
  const utilityTriggerRef=useRef<HTMLButtonElement>(null);
  useEffect(()=>{const sync=()=>setPlaytest(readPlaytestConsent());window.addEventListener(PLAYTEST_CONSENT_EVENT,sync);return()=>window.removeEventListener(PLAYTEST_CONSENT_EVENT,sync)},[]);
  const change=(id:keyof AudioPreferences,value:string)=>{setPrefs(previous=>({...previous,[id]:value}));window.dispatchEvent(new CustomEvent('case:audio-volume',{detail:{id,value}}))};
  const toggleMute=()=>{const next=!muted;setMuted(next);window.dispatchEvent(new CustomEvent('case:audio-mute',{detail:{muted:next}}))};
  const toggleEffects=()=>{setEffectsOn(value=>!value);window.dispatchEvent(new CustomEvent('case:atmosphere-toggle'))};
  const openGuide=()=>{setUtilityOpen(false);window.dispatchEvent(new CustomEvent('case:guide-open'))};
  const openArchive=()=>{setUtilityOpen(false);onArchive()};
  const goScene=()=>{setUtilityOpen(false);if(gameplay.navigate('scene')){window.dispatchEvent(new CustomEvent('case:audio-scene',{detail:{view:'scene'}}));window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'paper'}}))}};
  const restart=()=>{const error=gameplay.getPersistenceError();if(error){window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:`Không thể restart vì migration chưa an toàn: ${error}`}}));return}window.dispatchEvent(new CustomEvent('case:audio-stop'));gameplay.reset()};
  const stopPlaytest=()=>{const cleared=disablePlaytestConsent();gameplay.clearPlaytestLog();setPlaytest(null);if(!cleared)window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:'Consent đã tắt; chưa xác minh được xóa log playtest. Hãy giữ lại máy và thử lại sau.'}}))};
  return <><header className="topbar glass-subtle">
    <div className="brand" aria-label="HIMORIE — Tách Trà Cuối Cùng"><span className="brand-seal">H</span><span className="brand-copy"><b>HIMORIE</b><small>TÁCH TRÀ CUỐI CÙNG <i>·</i> HỒ SƠ 001</small></span></div>
    {landing?<nav className="landing-nav" aria-label="Điều hướng trang chủ"><a href="#case-intro">Hồ sơ</a><a href="#investigate">Điều tra</a><a href="#characters">Nhân vật</a><a href="#game-info">Thông tin</a></nav>:<InvestigationNavigation/>}
    <div className="top-actions"><button type="button" className="guide-launch" onClick={openGuide}>Cách chơi</button><button ref={utilityTriggerRef} type="button" className="utility-trigger" aria-haspopup="dialog" aria-expanded={utilityOpen} onClick={()=>setUtilityOpen(true)}><span aria-hidden="true">⌘</span><span>Tiện ích</span><i aria-hidden="true">⌄</i></button></div>
  </header>{utilityOpen&&<UtilityCenter openerRef={utilityTriggerRef} onClose={()=>setUtilityOpen(false)} onGuide={openGuide} onArchive={openArchive} onScene={goScene} started={state.started} prefs={prefs} muted={muted} onVolume={change} onMute={toggleMute} atmosphereEnabled={effectsOn} onAtmosphere={toggleEffects} playtest={playtest} onStopPlaytest={stopPlaytest} onRestart={restart}/>}</>;
}
