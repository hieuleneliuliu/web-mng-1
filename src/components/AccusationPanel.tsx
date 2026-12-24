import { useMemo } from 'react';
import type { GameData } from '../game-types';
import { useGame } from '../game/context';
import { selectAccusationView } from '../game/selectors';
export interface AccusationSnapshot { locked: boolean; groups: { key: string; title: string; options: { id: string; name: string; desc: string; image?: string; selected: boolean }[] }[]; decisive: { id: string; name: string; code: string; image: string }[]; feedback: string[] }
export function AccusationPanel({ data }: { data: GameData }) {
  const { gameplay, state } = useGame();
  const snap = useMemo(()=>selectAccusationView(state,data),[state,data]);
  if (!snap) return null;
  const send = (action: string, detail?: {group?:string;value?:string}) => {
    if(action==='select'&&detail?.group&&detail.value) gameplay.selectAccusation(detail.group,detail.value);
    if(action==='submit'){const result=gameplay.submitAccusation();if(result.status==='wrong')window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'wrong'}}));if(result.status==='correct')window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:'sting'}}));if(result.status==='incomplete')window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:'Hãy chọn đủ hung thủ, cách thức và động cơ trước khi kết luận.'}}));}
    if(action==='deduction') gameplay.navigate('deduction');
  };
  if (snap.locked) return <div className="locked-panel"><div className="big-icon">!</div><h3>Chưa đủ cơ sở để buộc tội</h3><p>Một cáo buộc sai người là một bất công thứ hai với gia đình nạn nhân. Hãy hoàn thành bảng suy luận trước — đó là nơi bốn mắt xích chứng cứ được kiểm chứng từng cái một.</p><div className="action-row"><button className="primary-btn" onClick={() => send('deduction')}>Mở bảng suy luận</button></div></div>;
  return <><div className="report-strip"><h4>BÁO CÁO KẾT LUẬN — BẰNG CHỨNG QUYẾT ĐỊNH</h4><p>Mở từng vật chứng để kiểm chứng lại trước khi đọc kết luận. Ba lựa chọn dưới đây phải khớp với đúng chuỗi chứng cứ này.</p><div className="ev-ref" style={{ margin: 0, border: 0, padding: '10px 4px 2px', background: 'transparent' }}>{snap.decisive.map(e => <button key={e.id} className="ev-chip" onClick={() => gameplay.openEvidence(e.id)}><img src={e.image} alt="" width={1248} height={832} loading="lazy" decoding="async" /><span>{e.code} · {e.name}</span></button>)}</div></div>
    {snap.groups.map(group => <div key={group.key} className="accuse-group"><h4>{group.title}</h4><div className="mini-options">{group.options.map(option => <button key={option.id} type="button" className={`mini-option${option.selected ? ' selected' : ''}`} onClick={() => send('select', { group: group.key, value: option.id })}>{option.image && <img src={option.image} alt="" width={720} height={1280} loading="lazy" decoding="async" />}<b>{option.name}</b>{option.desc}</button>)}</div></div>)}
    <div id="accuseFeedback">{snap.feedback.length > 0 && <div className="feedback wrong"><strong>Chưa đủ thuyết phục.</strong><ul>{snap.feedback.map((text, i) => <li key={i}>{text}</li>)}</ul></div>}</div>
    <div className="action-row"><button type="button" className="primary-btn big" onClick={() => send('submit')}>Đọc kết luận buộc tội</button><span className="mini-hint">Cả ba lựa chọn phải đúng đồng thời. Nếu sai, hệ thống sẽ chỉ ra mảnh ghép nào chưa khớp để bạn tự suy luận lại.</span></div>
  </>;
}
