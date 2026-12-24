import { useEffect, useState } from 'react';
import type { PointerEvent } from 'react';
import { useGame } from '../game/context';
import { CaseButton } from './ui/CaseButton';
import { CharacterPortraitGallery } from './CharacterPortraitGallery';
import { disablePlaytestConsent, enablePlaytestConsent, readPlaytestConsent } from '../game/playtest';

const portraitBySuspect:Record<string,string>={mai:'mai',linh:'linh',bao:'bao',tuan:'tuan'};
export function LandingPage() {
  const { gameplay, state, data:caseData } = useGame();
  const profiles=[...caseData.suspects.map(suspect=>({id:suspect.id,name:suspect.name,category:'NGƯỜI ĐƯỢC HỎI',role:suspect.role,summary:suspect.summary,image:`assets/images/characters/${portraitBySuspect[suspect.id]??suspect.id}.jpg`})),{id:'phuc',name:'Đỗ Trọng Phúc',category:'NẠN NHÂN',role:'68 tuổi · Chủ nhà thuốc đông y gia truyền Phúc Thọ',summary:'Ông Phúc, 68 tuổi, chủ nhà thuốc đông y gia truyền Phúc Thọ, được phát hiện trong phòng bào chế vào đêm 14/11.',image:'assets/images/characters/phuc.jpg'}];
  const [playtestEnabled,setPlaytestEnabled]=useState(()=>!!readPlaytestConsent());
  const [participantCode,setParticipantCode]=useState(()=>readPlaytestConsent()?.participantCode??'');
  const [consentError,setConsentError]=useState('');
  useEffect(()=>{const targets=[...document.querySelectorAll<HTMLElement>('.phase17-reveal, #characters.editorial-section')];if(!targets.length)return;if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){targets.forEach(node=>node.classList.add('is-revealed'));return;}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}}),{rootMargin:'0px 0px -7% 0px',threshold:.08});targets.forEach(node=>observer.observe(node));return()=>observer.disconnect();},[]);
  const parallax=(event:PointerEvent<HTMLElement>)=>{if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=event.currentTarget.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;const image=event.currentTarget.querySelector<HTMLElement>('img');image?.style.setProperty('--mx',`${(-x*5).toFixed(2)}px`);image?.style.setProperty('--my',`${(-y*4).toFixed(2)}px`);};
  const resetParallax=(event:PointerEvent<HTMLElement>)=>{const image=event.currentTarget.querySelector<HTMLElement>('img');image?.style.removeProperty('--mx');image?.style.removeProperty('--my');};
  const invalidSave=gameplay.hasInvalidSave();
  const persistenceError=gameplay.getPersistenceError();
  const begin=()=>{
    if(invalidSave)return;
    const previous=readPlaytestConsent();
    if(playtestEnabled){if(!enablePlaytestConsent(participantCode)){setConsentError('Nhập mã ẩn danh dạng P01, P02… hoặc bỏ chọn đồng ý để chơi không ghi nhật ký.');return;}if(!previous||previous.participantCode!==participantCode.trim().toUpperCase())gameplay.clearPlaytestLog();}
    else{disablePlaytestConsent();gameplay.clearPlaytestLog();}
    setConsentError('');window.dispatchEvent(new CustomEvent('case:audio-init'));
    if(state.started)gameplay.continueGame();
    else if(gameplay.start())window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:'Cuộc điều tra bắt đầu. Không có giới hạn thời gian — hãy khám hiện trường trước.'}}));
  };
  const togglePlaytest=(enabled:boolean)=>{setPlaytestEnabled(enabled);setConsentError('');if(!enabled){const cleared=disablePlaytestConsent();gameplay.clearPlaytestLog();if(!cleared)window.dispatchEvent(new CustomEvent('case:toast',{detail:{message:'Đã tắt consent, nhưng chưa thể xác minh xóa log trong bộ nhớ playtest. Hãy giữ lại máy và thử lại sau.'}}));}};
  return <section id="introPanel" className={`intro-panel landing-page${(!state.started || state.landingBoot) ? '' : ' hidden'}`}>
    <div className="landing-hero">
      <div className="landing-copy">
        <div className="landing-eyebrow"><span className="case-seal" aria-label="Hồ sơ mật">HỒ SƠ<br/>MẬT</span><p>HIMORIE · HỒ SƠ ĐIỀU TRA <b>001</b></p></div>
        <h1>Tách Trà<br/><em>Cuối Cùng</em></h1>
        <p className="intro-subtitle">Vụ án nhà thuốc Phúc Thọ</p>
        <p className="lead">Ông <strong>Đỗ Trọng Phúc</strong>, 68 tuổi — chủ nhà thuốc đông y gia truyền Phúc Thọ — được phát hiện đã chết trong phòng bào chế phía sau tiệm. Trong phòng còn một tách trà sâm uống dở và cuốn sổ quỹ mở.</p>
        <div className="intro-actions intro-actions--hero"><CaseButton variant="primary" size="lg" onClick={begin} disabled={invalidSave}>{invalidSave?'SAVE CẦN KHÔI PHỤC · KHÔNG GHI ĐÈ':state.started?'Tiếp tục điều tra':'Bắt đầu điều tra'}</CaseButton><CaseButton onClick={()=>window.dispatchEvent(new CustomEvent('case:guide-open'))}>Xem cách chơi</CaseButton></div>
        <p className="save-note">{invalidSave? persistenceError??'Không đọc được save hiện có. Dữ liệu gốc đang được giữ nguyên; thao tác ghi đã bị khóa để tránh ghi đè.':state.started?'Đã có tiến trình điều tra được lưu trên trình duyệt này.':'Một vụ án. Không giới hạn thời gian. Tiến trình tự lưu trên thiết bị.'}</p>
      </div>
      <figure className="landing-visual" onPointerMove={parallax} onPointerLeave={resetParallax}><img src="assets/images/scenes/pharmacy-room-wide.jpg" alt="Phòng bào chế nhà thuốc Phúc Thọ, chiếc bàn với sổ quỹ và tách trà bên cửa sổ" fetchPriority="high" decoding="async" width={1280} height={720}/><figcaption className="glass-standard"><span>HIỆN TRƯỜNG · 14 THÁNG 11</span><b>Phòng bào chế phía sau nhà thuốc</b></figcaption><span className="visual-index">CASE / 001</span></figure>
    </div>
    <section className="case-brief phase17-reveal" aria-label="Thông tin hồ sơ vụ án">
      <div className="case-facts"><div className="glass-subtle"><span>MÃ HỒ SƠ</span><b>001</b></div><div className="glass-subtle"><span>ĐỊA ĐIỂM</span><b>Phố cổ · Nhà thuốc Phúc Thọ</b></div><div className="glass-subtle"><span>THỜI ĐIỂM</span><b>Đêm 14/11 · Phát hiện 22:05</b></div><div className="case-clues glass-subtle"><span>DẤU VẾT BAN ĐẦU</span><b>Cửa khóa trong <i>·</i> Tách trà còn dở <i>·</i> Sổ quỹ mở</b></div></div>
      <div className="mission-block"><div><p className="section-overline">NHIỆM VỤ ĐIỀU TRA</p><h2>Bốn người có mặt.<br/>Mỗi người giữ một phần câu chuyện.</h2></div><p>Khám mười vị trí, thu thập vật chứng, thẩm vấn những người thân cận và tự nối các mâu thuẫn. Hãy xác định <strong>ai đã gây án, bằng cách nào và vì động cơ gì.</strong></p></div>
      <div className="victim-line"><span>NẠN NHÂN</span><b>Đỗ Trọng Phúc</b><i>·</i><span>68 tuổi</span><i>·</i><span>Chủ nhà thuốc đông y gia truyền</span></div>
    </section>
    <section id="case-intro" className="editorial-section editorial-paper phase17-reveal"><div className="editorial-inner"><p className="section-overline">HỒ SƠ 001 · BỐI CẢNH</p><h2>Một căn phòng khóa kín.<br/><em>Một tách trà uống dở.</em></h2><p>Đỗ Trọng Phúc, chủ nhà thuốc đông y Phúc Thọ, được phát hiện trong phòng bào chế vào đêm 14/11. Cuốn sổ quỹ còn mở; cánh cửa bị khóa từ bên trong. Những chi tiết ban đầu chưa kể hết câu chuyện.</p><div className="case-facts editorial-facts"><div><span>HỒ SƠ</span><b>Vụ án nhà thuốc Phúc Thọ</b></div><div><span>PHÁT HIỆN</span><b>22:05 · Đêm 14/11</b></div><div><span>ĐIỂM BẮT ĐẦU</span><b>Phòng bào chế phía sau tiệm</b></div></div></div></section>
    <section id="investigate" className="editorial-section editorial-charcoal phase17-reveal"><div className="editorial-inner"><p className="section-overline">PHƯƠNG PHÁP ĐIỀU TRA</p><h2>Quan sát. Đối chiếu.<br/><em>Tự nối các mảnh ghép.</em></h2><div className="investigation-steps"><article><span>01 / KHÁM</span><h3>Đọc hiện trường</h3><p>Khảo sát phòng bào chế và mở các vị trí có thể kiểm tra.</p></article><article><span>02 / THẨM VẤN</span><h3>Nghe lời khai</h3><p>Hỏi bốn người được điều tra; đối chiếu lời nói với vật chứng.</p></article><article><span>03 / SUY LUẬN</span><h3>Kiểm chứng mối nối</h3><p>Ghim chứng cứ, trả lời câu hỏi suy luận rồi đưa ra kết luận.</p></article></div></div></section>
    <section id="characters" className="editorial-section editorial-paper phase17-reveal"><div className="editorial-inner"><p className="section-overline">NHỮNG NGƯỜI TRONG HỒ SƠ</p><CharacterPortraitGallery profiles={profiles}/></div></section>
    <section className="editorial-section editorial-scene phase17-reveal"><div className="editorial-inner editorial-split"><div><p className="section-overline">PHÒNG BÀO CHẾ · PHÚC THỌ</p><h2>Hiện trường giữ lại những gì người ta bỏ sót.</h2><p>Tủ thuốc, bàn làm việc, cửa sổ và những vật dụng quanh căn phòng là nơi cuộc điều tra bắt đầu. Mỗi phát hiện được kiểm tra trong ngữ cảnh của nó.</p></div><img src="assets/images/scenes/closeups/desk-wide.jpg" alt="Bàn làm việc trong phòng bào chế nhà thuốc Phúc Thọ" loading="lazy" decoding="async" width="1280" height="720"/></div></section>
    <section id="game-info" className="editorial-section editorial-charcoal phase17-reveal"><div className="editorial-inner editorial-feature"><div><p className="section-overline">TRẢI NGHIỆM ĐIỀU TRA</p><h2>Từ chi tiết rời rạc<br/><em>đến kết luận có căn cứ.</em></h2><p>Khám ảnh hiện trường, xem hồ sơ vật chứng, thẩm vấn theo ngữ cảnh, nối các vật chứng trên bảng ghim và tự đưa ra kết luận. Tiến trình tự lưu trên thiết bị; không có giới hạn thời gian.</p></div><div className="feature-preview"><img src="assets/images/evidence/ledger.jpg" alt="Trang sổ quỹ được thu thập làm vật chứng" loading="lazy"/><span>VẬT CHỨNG · SỔ QUỸ</span><b>Mỗi chi tiết cần được đặt cạnh lời khai.</b></div></div></section>
    <section className="editorial-section editorial-cta phase17-reveal"><p className="section-overline">HỒ SƠ 001 ĐANG CHỜ</p><h2>Hãy bắt đầu từ hiện trường.</h2><button type="button" className="primary-btn" onClick={begin} disabled={invalidSave}>{state.started?'Tiếp tục điều tra':'Bắt đầu điều tra'}</button></section>
    <section className="playtest-area phase17-reveal" aria-label="Tùy chọn playtest"><label className="playtest-consent__toggle"><input type="checkbox" checked={playtestEnabled} onChange={event=>togglePlaytest(event.target.checked)}/><span><b>Tham gia playtest ẩn danh (tùy chọn)</b><small>Chỉ ghi cục bộ trong tab này; không gửi mạng. Có thể tắt bất cứ lúc nào.</small></span></label>{playtestEnabled&&<label className="playtest-consent__code">Mã người tham gia<input value={participantCode} onChange={event=>setParticipantCode(event.target.value.toUpperCase().slice(0,8))} placeholder="P01" autoComplete="off" aria-describedby="playtestPrivacyNote"/><small id="playtestPrivacyNote">Chỉ dùng mã do người tổ chức cấp. Không nhập tên hoặc dữ liệu cá nhân.</small></label>}{consentError&&<p className="playtest-consent__error" role="alert">{consentError}</p>}</section>
  </section>;
}
