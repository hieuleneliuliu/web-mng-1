import { useGame } from '../game/context';
const routes=[['scene','1 · Hiện trường'],['interrogate','2 · Thẩm vấn'],['board','3 · Bảng ghim'],['deduction','4 · Suy luận'],['accuse','5 · Kết luận']] as const;
export function InvestigationNavigation() {
  const {state,gameplay}=useGame();
  if(!state.started || state.landingBoot)return null;
  const visibleRoutes=state.endedAt?[...routes,['ending','Kết thúc · Hồ sơ'] as const]:routes;
  return <nav className="stage-nav" aria-label="Các giai đoạn điều tra">{visibleRoutes.map(([id,label])=>{
    const available=gameplay.canNavigate(id);
    return <button key={id} type="button" className={`nav-btn${state.view===id?' active':''}${available?' ready':''}`} disabled={!available} aria-current={state.view===id?'step':undefined} onClick={()=>{if(gameplay.navigate(id)){window.dispatchEvent(new CustomEvent('case:audio-scene',{detail:{view:id}}));window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:id==='board'?'thock':'paper'}}));}}}>{label}</button>;
  })}</nav>;
}
