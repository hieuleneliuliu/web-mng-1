import { useEffect, useMemo, useState } from 'react';
import { useGame } from '../game/context';
import type { GameData } from '../game-types';

const imageById: Record<string, string> = {
  bodyReport: 'body-report', labTea: 'lab-tea', fingerprint: 'fingerprint', cupShelf: 'cup-shelf',
  ledger: 'ledger', memo: 'memo', cabinetLog: 'cabinet-log', phoneLog: 'phone-log', camera: 'camera',
  glove: 'glove', windowMark: 'window-mark', cafeBill: 'cafe-bill', shiftLog: 'shift-log',
};

/** React port of HIMORIE's evidence-focused modal surface, driven by Tách Trà's
 * own case dataset. Collection and progression remain in the existing case
 * reducer/runtime; this component owns the actual evidence-inspection UI. */
export function EvidenceModal({ data }: { data: GameData }) {
  const { state, gameplay } = useGame();
  const evidenceId = state.activeEvidenceId;
  const evidence = evidenceId ? data.evidence[evidenceId] : null;
  const keys = useMemo(() => Object.keys(data.evidence), [data]);
  const [showAnalysis,setShowAnalysis]=useState(false);

  useEffect(() => {
    if (!evidence || !evidenceId) return;
    gameplay.markEvidenceViewed(evidenceId);
    window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'paper'}}));
    setShowAnalysis(false);
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow=document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => {
      if(event.key==='Escape'){close();return;}
      if(event.key!=='Tab')return;
      const panel=document.querySelector<HTMLElement>('.modal:not(.hidden) .modal-card');
      const items=panel?[...panel.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled),[tabindex]:not([tabindex="-1"])')]:[];
      if(!items.length)return;
      const first=items[0],last=items[items.length-1];
      if(event.shiftKey&&(document.activeElement===first||!panel?.contains(document.activeElement))){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&(document.activeElement===last||!panel?.contains(document.activeElement))){event.preventDefault();first.focus();}
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    document.querySelector<HTMLElement>('.modal:not(.hidden) .modal-x')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, [evidence, evidenceId]);

  function close() { gameplay.closeEvidence(); }
  function sourceOf(id: string) {
    const scene = data.scenes.find((item) => item.evidence?.includes(id));
    if (scene) return `Hiện trường: ${scene.label}`;
    for (const suspect of data.suspects) {
      const topic = suspect.topics.find((item) => item.grantsEvidence === id);
      if (topic) return `Lời khai của ${suspect.name} trong phòng thẩm vấn`;
    }
    return 'Hồ sơ vụ án';
  }

  const visible = !!evidence;
  const imageId = evidenceId ? imageById[evidenceId] : undefined;
  const ordinal = evidenceId ? keys.indexOf(evidenceId) + 1 : 0;
  const linkedEvidence = evidenceId ? data.boardConnections.flatMap(link => link.a===evidenceId?[link.b]:link.b===evidenceId?[link.a]:[]).filter((id,index,all)=>all.indexOf(id)===index&&state.evidence[id]).map(id=>({id,item:data.evidence[id]})) : [];
  return (
    <div className={`modal${visible ? '' : ' hidden'}`} role={visible ? 'dialog' : undefined} aria-modal={visible ? true : undefined} aria-labelledby="reactModalTitle" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <button className="modal-backdrop" type="button" aria-label="Đóng vật chứng" onClick={close} />
      {evidence && evidenceId && (
        <article className="modal-card glass-premium" role="document">
          <button type="button" className="modal-x" aria-label="Đóng" onClick={close}>×</button>
          <img className="modal-img" src={`assets/images/evidence/${imageId}.jpg`} alt={evidence.name} width={1248} height={832} fetchPriority="high" decoding="async" />
          <div className="modal-content">
            <p className="kicker">HỒ SƠ VẬT CHỨNG · {evidence.category}</p>
            <h3 id="reactModalTitle">{evidence.name}</h3>
            <p className="modal-meta">EV-{String(ordinal).padStart(2, '0')} · Nguồn: {sourceOf(evidenceId)} <span className="evidence-filed">✓ ĐÃ LƯU</span></p>
            <section className="evidence-layer"><span className="evidence-layer__label">01 / GHI CHÉP HỒ SƠ</span><div className="evidence-modal-copy" dangerouslySetInnerHTML={{ __html: `<p>${evidence.desc}</p>` }} /></section>
            <section className="evidence-layer evidence-layer--analysis"><button type="button" className="analysis-toggle" aria-expanded={showAnalysis} onClick={()=>setShowAnalysis(v=>!v)}><span><small>02 / TỰ SUY LUẬN</small><b>Ý nghĩa của vật chứng</b></span><i>{showAnalysis?'−':'＋'}</i></button>{showAnalysis&&<div className="sig-box" dangerouslySetInnerHTML={{__html:evidence.significance}}/>}</section>
            {linkedEvidence.length>0&&<section className="evidence-links"><span className="evidence-layer__label">03 / ĐỐI CHIẾU TRONG HỒ SƠ</span><p>Những vật chứng này có liên hệ đã ghi nhận trên bảng điều tra:</p><div>{linkedEvidence.map(({id,item})=><button type="button" key={id} className="ev-chip" onClick={()=>gameplay.openEvidence(id)}><img src={`assets/images/evidence/${imageById[id]}.jpg`} alt="" width={1248} height={832} loading="lazy" decoding="async"/><span>{item.name}</span></button>)}</div></section>}
            <div className="action-row">
              <button type="button" id="modalToInterrogateBtn" className="secondary-btn" onClick={() => { close(); gameplay.navigate('interrogate'); }}>Đến phòng thẩm vấn để đối chất</button>
              <button type="button" className="ghost-btn" onClick={close}>Đóng hồ sơ</button>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
