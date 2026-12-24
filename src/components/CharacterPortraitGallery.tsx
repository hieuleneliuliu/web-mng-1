import { useEffect, useId, useRef, useState } from 'react';

export interface CharacterProfile {
  id: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  image: string;
}

export function CharacterPortraitGallery({ profiles }: { profiles: CharacterProfile[] }) {
  const [active, setActive] = useState<CharacterProfile | null>(null);
  const headingId = useId();
  return <>
    <section className="character-gallery phase17-reveal" aria-labelledby={headingId}>
      <header className="character-gallery__heading">
        <div><p className="section-overline">HỒ SƠ NHÂN VẬT</p><h2 id={headingId}>Bốn lời khai. Một đêm không trọn vẹn.</h2></div>
        <span>04 NGƯỜI ĐƯỢC HỎI · 01 NẠN NHÂN</span>
      </header>
      <div className="character-gallery__grid">
        {profiles.map(profile => <CharacterPortraitCard key={profile.id} profile={profile} onOpen={() => setActive(profile)} />)}
      </div>
    </section>
    {active && <CharacterProfileDialog key={active.id} profile={active} onClose={() => setActive(null)} />}
  </>;
}

function CharacterPortraitCard({ profile, onOpen }: { profile: CharacterProfile; onOpen: () => void }) {
  return <article className={`character-portrait${profile.id === 'phuc' ? ' character-portrait--victim' : ''}`}>
    <button className="character-portrait__trigger" type="button" onClick={onOpen} aria-haspopup="dialog" aria-label={`Mở hồ sơ nhân vật: ${profile.name}`}>
      <span className="character-portrait__frame"><img src={profile.image} alt={`Chân dung ${profile.name}`} width={1024} height={1280} loading="lazy" decoding="async" /></span>
      <span className="character-portrait__caption">
        <span className="character-portrait__category">{profile.category}</span>
        <strong>{profile.name}</strong>
        <span className="character-portrait__role">{profile.role}</span>
        <span className="character-portrait__more">Xem hồ sơ <span aria-hidden="true">↗</span></span>
      </span>
    </button>
  </article>;
}

function CharacterProfileDialog({ profile, onClose }: { profile: CharacterProfile; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>('.character-profile__close')?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, []);

  return <dialog ref={dialogRef} className="character-profile" aria-labelledby={titleId} onClose={onClose} onKeyDown={event=>{if(event.key!=='Tab')return;const dialog=dialogRef.current;const items=dialog?[...dialog.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled),[tabindex]:not([tabindex="-1"])')].filter(item=>item.offsetParent!==null):[];if(!items.length)return;const first=items[0],last=items[items.length-1];if(event.shiftKey&&(document.activeElement===first||!dialog?.contains(document.activeElement))){event.preventDefault();last.focus();}else if(!event.shiftKey&&(document.activeElement===last||!dialog?.contains(document.activeElement))){event.preventDefault();first.focus();}}} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
    <button className="character-profile__close" type="button" aria-label={`Đóng hồ sơ ${profile.name}`} onClick={() => dialogRef.current?.close()}>×</button>
    <div className="character-profile__layout">
      <figure className="character-profile__art"><img src={profile.image} alt={`Chân dung ${profile.name}`} width={1024} height={1280} fetchPriority="high" decoding="async" /></figure>
      <section className="character-profile__details">
        <p className="character-profile__eyebrow">HỒ SƠ NHÂN VẬT · {profile.category}</p>
        <h2 id={titleId}>{profile.name}</h2>
        <p className="character-profile__role">{profile.role}</p>
        <div className="character-profile__rule" />
        <h3>Thông tin trong hồ sơ</h3>
        <p className="character-profile__summary">{profile.summary}</p>
        <p className="character-profile__note">Chân dung minh họa được tạo riêng cho giao diện; thông tin vụ án lấy từ hồ sơ hiện có.</p>
      </section>
    </div>
  </dialog>;
}
