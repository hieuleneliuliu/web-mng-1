import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react';
import { useGame } from '../game/context';
import { selectSceneView } from '../game/selectors';
export interface SceneSpot { id: string; x: number; y: number; label: string; found: boolean }
export interface SceneDetail { id: string; label: string; title: string; body: string[]; finding: string; evidence: { id: string; code: string; name: string; image: string }[]; image: string }
export interface SceneSnapshot { selected: string | null; found: number; total: number; image: string; caption: string; hotspots: SceneSpot[]; detail: SceneDetail | null }

export function SceneViewer() {
  const { gameplay, state, data:caseData } = useGame();
  const data = useMemo(()=>selectSceneView(state,caseData),[state,caseData]);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const previousScene = useRef<string | null>(null);
  useEffect(() => {
    if (!data?.selected) { setScale(1); setPan({ x: 0, y: 0 }); previousScene.current = null; return; }
    if (previousScene.current !== data.selected) {
      const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setScale(reducedMotion?1:window.matchMedia('(max-width: 760px)').matches ? 1.38 : 1.62);
      setPan({ x: 0, y: 0 });
      previousScene.current = data.selected;
    }
  }, [data?.selected]);
  const select = (id: string) => {
    const result=gameplay.discoverHotspot(id);if(!result.ok)return;
    window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:result.first?(id==='cameraBox'?'camera':'thock'):'paper'}}));
    if(result.first){const label=data.hotspots.find(item=>item.id===id)?.label??id;const names=result.evidence.map(evidenceId=>caseData.evidence[evidenceId]?.name).filter(Boolean);window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:names.length?`Đã khám “${label}” — thu thập: ${names.join(', ')}`:`Đã khám “${label}”.`}}));}
  };
  const reset = () => { setScale(1); setPan({ x: 0, y: 0 }); };
  const clampPan = (x: number, y: number, s: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return { x: 0, y: 0 };
    return { x: Math.max(-r.width * (s - 1) / (2 * s), Math.min(r.width * (s - 1) / (2 * s), x)), y: Math.max(-r.height * (s - 1) / (2 * s), Math.min(r.height * (s - 1) / (2 * s), y)) };
  };
  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (!data.selected || Math.abs(event.deltaY) < 2) return;
    event.preventDefault();
    const next = Math.max(1, Math.min(3.2, scale * (event.deltaY < 0 ? 1.12 : 0.9)));
    setScale(next); setPan(value => clampPan(value.x, value.y, next));
  };
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (scale <= 1.01 || (event.target as HTMLElement).closest('button')) return;
    frame.current?.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
    setDragging(true);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setPan(clampPan(drag.current.px + event.clientX - drag.current.x, drag.current.py + event.clientY - drag.current.y, scale));
  };
  const stopDrag = () => { drag.current = null; setDragging(false); };
  const transformStyle: CSSProperties = { transform: `translate(${pan.x}px,${pan.y}px) scale(${scale})`, transformOrigin: data.hotspots.find(spot => spot.id === data.selected) ? `${data.hotspots.find(spot => spot.id === data.selected)!.x}% ${data.hotspots.find(spot => spot.id === data.selected)!.y}%` : '50% 50%' };
  return <>
    <div className="view-head"><div><p className="kicker">Giai đoạn 1 · Khám xét hiện trường</p><h2>Phòng bào chế sau nhà thuốc</h2><p>Bấm các điểm đánh dấu trên ảnh để máy quay tiến gần từng vị trí. Thu thập đủ dấu vết trước khi thẩm vấn sâu.</p></div><div className="progress-box"><span>Đã khám</span><strong>{data.found}/{data.total}</strong></div></div>
    <div className="scene-shell scene-react-shell">
      <div ref={frame} className={`scene${dragging ? ' is-panning' : ''}`} aria-label="Ảnh hiện trường với 10 điểm có thể khám" onWheel={onWheel} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDrag} onPointerCancel={stopDrag}>
        <div className={`scene-transform scene-react-transform${scale > 1.01 ? ' zoomed' : ''}`} style={transformStyle}><img className="scene-img" src={data.image} alt="Toàn cảnh phòng bào chế nhà thuốc Phúc Thọ về đêm với bàn làm việc, tủ thuốc, cửa sổ và két sắt" fetchPriority="high" decoding="async" width={1280} height={720} />
          <div className="hotspots">{data.hotspots.map((spot, index) => <button key={spot.id} type="button" className={`hotspot${spot.found ? ' found' : ''}${data.selected === spot.id ? ' selected' : ''}`} style={{ left: `clamp(20px, ${spot.x}%, calc(100% - 20px))`, top: `clamp(20px, ${spot.y}%, calc(100% - 20px))` }} onClick={() => select(spot.id)} title={spot.label} aria-label={`Khám: ${spot.label}`} data-label={spot.label}><span>{String(index + 1).padStart(2,'0')}</span></button>)}</div>
        </div>
        {scale > 1.01 && <button type="button" className="scene-reset" onClick={reset}>↺ Toàn cảnh</button>}
        <div className="scene-camera-tools"><button type="button" aria-label="Thu nhỏ" onClick={() => { const n = Math.max(1, scale / 1.2); setScale(n); setPan(p => clampPan(p.x, p.y, n)); }}>−</button><span>{Math.round(scale * 100)}%</span><button type="button" aria-label="Phóng to" onClick={() => setScale(n => Math.min(3.2, n * 1.2))}>+</button></div>
        <div className="scene-caption">{data.caption}</div>
      </div>
      <div className={`scene-detail glass-standard${data.detail ? ' has-inspector' : ''}`}>
        {data.detail ? <><div className="inspector-media"><img src={data.detail.image} alt={data.detail.label} loading="lazy" decoding="async" /><span className="inspector-tag">KHẢO SÁT GẦN</span></div><div className="inspector-body"><p className="kicker">Inspector · Hiện trường</p><h3>{data.detail.title}</h3>{data.detail.body.map((p, i) => <p key={i}>{p}</p>)}<div className="finding-box"><b>Kết luận tại chỗ:</b> <span dangerouslySetInnerHTML={{ __html: data.detail.finding }} /></div>{data.detail.evidence.length > 0 && <div className="evidence-alert"><strong>Đưa vào túi vật chứng:</strong>{data.detail.evidence.map(ev => <button key={ev.id} type="button" className="ev-chip" onClick={() => gameplay.openEvidence(ev.id)}><img src={ev.image} alt="" width={1248} height={832} loading="lazy" decoding="async" /><span>{ev.code} · {ev.name}</span></button>)}</div>}</div></> : <p className="empty-note">Chọn một điểm đánh dấu để bắt đầu khám xét. Cảnh sát đã phong tỏa hiện trường; thi thể được đưa đi khám nghiệm, nhưng phòng vẫn giữ nguyên như đêm qua.</p>}
      </div>
    </div>
  </>;
}
