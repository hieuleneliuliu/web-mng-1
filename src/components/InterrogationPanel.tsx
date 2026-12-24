import { useEffect, useMemo, useRef, useState } from 'react';
import { useGame } from '../game/context';
import { selectInterrogationView } from '../game/selectors';

interface TopicView { id:string;label:string;done:boolean;locked:boolean;confrontation:boolean;evidenceId?:string|null;lockedHint?:string }
interface ChatMessage { id:string;who:'you'|'suspect'|'narrator';text:string;confrontation?:boolean;attachmentId?:string }
export interface SuspectView { id:string;name:string;role:string;summary:string;image:string;topicsDone:number;totalTopics:number }

export function InterrogationPanel(){
 const {gameplay,state,data}=useGame();
 const snapshot=useMemo(()=>selectInterrogationView(state,data),[state,data]);
 const [mobileChat,setMobileChat]=useState(false),[search,setSearch]=useState(''),[picker,setPicker]=useState<'questions'|'evidence'|null>(null),[profileOpen,setProfileOpen]=useState(false),[busy,setBusy]=useState(false);
 const pendingSuspect=useRef<string|null>(null),profileCloseRef=useRef<HTMLButtonElement>(null),profileTriggerRef=useRef<HTMLElement|null>(null);
 const logRef=useRef<HTMLDivElement>(null),nearBottom=useRef(true),lastSuspect=useRef(snapshot.suspect.id),lock=useRef(false),timer=useRef<number|null>(null);
 const [notice,setNotice]=useState('');
 const filtered=snapshot.suspects.filter(s=>`${s.name} ${s.role}`.toLocaleLowerCase('vi').includes(search.toLocaleLowerCase('vi')));
 const queued=(snapshot.queue??[]) as any[];
 const evidenceTopics=snapshot.present.filter(t=>!t.done&&t.evidenceId&&state.evidence[t.evidenceId]);
 const lockedEvidenceTopics=snapshot.present.filter(t=>!t.done&&t.locked);
 useEffect(()=>{const log=logRef.current;if(!log)return;if(lastSuspect.current!==snapshot.suspect.id){lastSuspect.current=snapshot.suspect.id;nearBottom.current=true;log.scrollTop=log.scrollHeight;return}if(nearBottom.current)log.scrollTop=log.scrollHeight},[snapshot.transcript.length,queued.length,snapshot.suspect.id,busy]);
 useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current)},[]);
 const selectSuspect=(id:string)=>{gameplay.selectSuspect(id);setMobileChat(true);setPicker(null);setProfileOpen(false)};
 const sendTopic=(topic:TopicView)=>{
  if(lock.current||topic.done)return;
  if(queued.length){setNotice('Hoàn tất phần lời khai đang chờ trước khi mở chủ đề khác.');return;}
  if(topic.locked){const result=gameplay.completeTopic(snapshot.suspect.id,topic.id);if(result.status==='locked')setNotice(result.lockedHint||'Cần thêm vật chứng trước khi hỏi.');return;}
  lock.current=true;setNotice('');setPicker(null);
  const suspectId=snapshot.suspect.id;
  const result=gameplay.completeTopic(suspectId,topic.id);
  if(result.status!=='ready'){lock.current=false;if(result.status==='locked')setNotice(result.lockedHint||'Cần thêm vật chứng trước khi hỏi.');return;}
  pendingSuspect.current=suspectId;setBusy(true);
  window.dispatchEvent(new CustomEvent('case:audio-sfx',{detail:{name:result.confrontation?'sting':'paper'}}));
  if(result.evidenceId)setNotice(`Đã ghi nhận vật chứng: ${data.evidence[result.evidenceId]?.name??result.evidenceId}`);
  // Brief reveal beat after the question is already in the persisted conversation.
  timer.current=window.setTimeout(()=>{timer.current=null;gameplay.advanceChat(suspectId);pendingSuspect.current=null;setBusy(false);lock.current=false},170);
 };
 const advance=()=>{if(queued.length)gameplay.advanceChat(snapshot.suspect.id)};
 const openProfile=()=>{profileTriggerRef.current=document.activeElement as HTMLElement;setProfileOpen(true)};
 const closeProfile=()=>setProfileOpen(false);
 useEffect(()=>{if(!profileOpen)return;const previous=profileTriggerRef.current;profileCloseRef.current?.focus();const key=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();setProfileOpen(false)}else if(event.key==='Tab'){event.preventDefault();profileCloseRef.current?.focus()}};document.addEventListener('keydown',key);return()=>{document.removeEventListener('keydown',key);previous?.focus?.()}},[profileOpen]);
 const renderMessage=(line:ChatMessage,index:number)=><article key={line.id||`${index}-${line.text}`} className={`tg-message tg-message--${line.who}${line.confrontation?' is-confrontation':''}`}>
  {line.who==='suspect'&&<img className="tg-message__avatar" src={snapshot.suspect.image} alt="" width={48} height={60}/>}
  <div className="tg-message__content">{line.attachmentId&&(()=>{const item=snapshot.evidence.find(e=>e.id===line.attachmentId);return item?<div className="tg-attachment-card"><img src={item.image} alt="" width={112} height={72}/><span><small>VẬT CHỨNG ĐÍNH KÈM</small><b>{item.name}</b></span></div>:null})()}{line.confrontation&&!line.attachmentId&&<small className="tg-attachment-label">ĐỐI CHẤT</small>}<p>{line.text}</p><time>{line.who==='you'?'Bạn':line.who==='suspect'?snapshot.suspect.name:'Biên bản'}</time></div>
  {line.who==='you'&&<span className="tg-message__you-avatar" aria-hidden="true">ĐT</span>}
 </article>;
 const messages=(snapshot.transcript as ChatMessage[]);
 return <section className={`tg-shell${mobileChat?' is-mobile-chat':''}`} aria-label="Tin nhắn thẩm vấn">
  <aside className="tg-sidebar" aria-label="Danh sách cuộc trò chuyện">
   <div className="tg-sidebar__top"><div className="tg-sidebar__brand"><span className="tg-mark">H</span><div><b>HỒ SƠ THẨM VẤN</b><small>04 cuộc trò chuyện</small></div></div><label className="tg-search"><span aria-hidden="true">⌕</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm nghi phạm" aria-label="Tìm nghi phạm"/></label></div>
   <div className="tg-chat-list">{filtered.map(s=>{const last=(state.transcripts[s.id]??[]).filter((m:any)=>m.w!=='heading').at(-1) as any;const waiting=(state.chatQueues[s.id]??[]).length;return <button key={s.id} className={`tg-chat-row${snapshot.suspect.id===s.id?' is-active':''}`} aria-current={snapshot.suspect.id===s.id?'true':undefined} onClick={()=>selectSuspect(s.id)}>
    <span className="tg-chat-row__avatar"><img src={s.image} alt="" width={52} height={65}/><i/></span><span className="tg-chat-row__copy"><b>{s.name}</b><span>{last?.t??s.role}</span></span><span className="tg-chat-row__meta">{waiting>0?<small title={`${waiting} phần lời khai đang chờ`}>+{waiting}</small>:s.topicsDone>0?<small>{s.topicsDone}/{s.totalTopics}</small>:null}</span>
   </button>})}{!filtered.length&&<p className="tg-no-results">Không tìm thấy hồ sơ phù hợp.</p>}</div>
   <div className="tg-sidebar__foot">Hồ sơ được lưu theo từng nghi phạm</div>
  </aside>
  <section className="tg-conversation" aria-label={`Cuộc trò chuyện với ${snapshot.suspect.name}`}>
   <header className="tg-header"><button className="tg-back" type="button" onClick={()=>setMobileChat(false)} aria-label="Quay lại danh sách nghi phạm">←</button><img className="tg-header__avatar" src={snapshot.suspect.image} alt="" width={52} height={65}/><div className="tg-header__identity"><b>{snapshot.suspect.name}</b><span>{snapshot.suspect.role}</span></div><span className="tg-header__status">{snapshot.suspect.topicsDone}/{snapshot.suspect.totalTopics} CHỦ ĐỀ</span><button className="tg-icon-button" onClick={openProfile} aria-label="Mở hồ sơ nghi phạm" title="Hồ sơ">i</button><button className="tg-icon-button tg-options" onClick={()=>setPicker(picker?'questions':'questions')} aria-label="Mở danh sách câu hỏi" title="Câu hỏi">⋯</button></header>
   <div className="tg-history" ref={logRef} id="dialogueLog" aria-live="polite" aria-relevant="additions text" onScroll={e=>{const el=e.currentTarget;nearBottom.current=el.scrollHeight-el.scrollTop-el.clientHeight<90}}>
    <div className="tg-day-separator"><span>BIÊN BẢN HỎI CUNG</span></div>
    {!messages.length&&!busy&&<div className="tg-welcome"><span>◇</span><b>Cuộc trò chuyện bắt đầu tại đây</b><p>Chọn câu hỏi ở thanh soạn tin bên dưới. Mỗi lượt sẽ nhận một phản hồi.</p></div>}
    {messages.map(renderMessage)}
    {busy&&pendingSuspect.current===snapshot.suspect.id&&<div className="tg-typing" aria-label="Đang ghi nhận câu hỏi"><span/><span/><span/></div>}
    {queued.length>0&&!busy&&<div className="tg-followup"><span>Còn {queued.length} phần lời khai trong chủ đề này</span><button type="button" onClick={advance}>Hỏi tiếp <b aria-hidden="true">↓</b></button></div>}
    <div className="tg-history-end"/>
   </div>
   {notice&&<div className="tg-notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Đóng thông báo">×</button></div>}
   {picker&&<div className="tg-picker" role="region" aria-label={picker==='questions'?'Chọn câu hỏi':'Chọn vật chứng'}>
    <div className="tg-picker__head"><div><span>{picker==='questions'?'HỎI CHUYỆN':'ĐÍNH KÈM VẬT CHỨNG'}</span><b>{picker==='questions'?'Chọn một chủ đề':'Chọn vật chứng đã thu thập'}</b></div><button type="button" onClick={()=>setPicker(null)} aria-label="Đóng danh sách">×</button></div>
    {picker==='questions'?<div className="tg-picker__list">{snapshot.ask.map(t=><button key={t.id} type="button" disabled={t.done||busy} className={`tg-question${t.done?' is-done':''}${t.locked?' is-locked':''}`} onClick={()=>sendTopic(t)}><span>{t.done?'✓':t.locked?'⌑':'↗'}</span><b>{t.label}</b><small>{t.done?'ĐÃ HỎI':t.locked?'CHƯA MỞ':'GỬI CÂU HỎI'}</small></button>)}</div>:<div className="tg-picker__list">{evidenceTopics.map(t=>{const item=snapshot.evidence.find(e=>e.id===t.evidenceId);return <button key={t.id} type="button" disabled={busy} className="tg-question tg-evidence-option" onClick={()=>sendTopic(t)}><img src={item?.image} alt="" width={48} height={36}/><span>↗</span><b>{item?.name??t.label}<small>{t.label}</small></b><small>GỬI</small></button>})}{lockedEvidenceTopics.map(t=><button key={t.id} type="button" disabled className="tg-question tg-locked-evidence" title={t.lockedHint}><span>⌑</span><b>{t.label}<small>{t.lockedHint||'Chưa đủ bằng chứng'}</small></b><small>CHƯA MỞ</small></button>)}{!evidenceTopics.length&&!lockedEvidenceTopics.length&&<p className="tg-empty-picker">Không có chủ đề đối chất đang mở hoặc bị khóa trong cuộc trò chuyện này.</p>}</div>}
   </div>}
   <footer className="tg-composer"><button type="button" className={`tg-attach${picker==='evidence'?' is-selected':''}`} onClick={()=>setPicker(picker==='evidence'?null:'evidence')} disabled={busy||queued.length>0} aria-label="Đính kèm vật chứng" title="Vật chứng">+</button><button type="button" className={`tg-composer__input${picker==='questions'?' is-selected':''}`} onClick={()=>setPicker(picker==='questions'?null:'questions')} disabled={busy||queued.length>0} aria-expanded={picker==='questions'}><span>Chọn câu hỏi điều tra…</span><small>Không nhận câu hỏi tự do</small></button><button type="button" className="tg-send" onClick={()=>setPicker(picker==='questions'?null:'questions')} disabled={busy} aria-label="Chọn câu hỏi để gửi" title="Chọn câu hỏi">➤</button></footer>
  </section>
  {profileOpen&&<><button className="tg-profile-scrim" aria-label="Đóng hồ sơ" onClick={()=>setProfileOpen(false)}/><aside className="tg-profile" role="dialog" aria-modal="true" aria-labelledby="tg-profile-title"><header><b>HỒ SƠ NHÂN VẬT</b><button ref={profileCloseRef} onClick={closeProfile} aria-label="Đóng hồ sơ">×</button></header><img className="tg-profile__portrait" src={snapshot.suspect.image} alt={`Chân dung ${snapshot.suspect.name}`} width={400} height={500}/><h2 id="tg-profile-title">{snapshot.suspect.name}</h2><p className="tg-profile__role">{snapshot.suspect.role}</p><p>{snapshot.suspect.summary}</p><div className="tg-profile__progress">{snapshot.suspect.topicsDone}/{snapshot.suspect.totalTopics} chủ đề đã hỏi</div><p className="tg-profile__disclaimer">Hồ sơ hiện có · Không hiển thị suy luận chưa mở khóa</p></aside></>}
 </section>
}
