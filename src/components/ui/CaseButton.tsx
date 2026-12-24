import type { ButtonHTMLAttributes, ReactNode } from 'react';
export type ButtonVariant='primary'|'secondary'|'ghost'|'glass'|'danger'|'icon';
type Props=ButtonHTMLAttributes<HTMLButtonElement>&{variant?:ButtonVariant;size?:'sm'|'md'|'lg'|'icon';loading?:boolean;leadingIcon?:ReactNode;trailingIcon?:ReactNode};
const Arrow=()=> <svg className="button-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
/** Semantic, native button primitives: variants describe priority; size and states remain orthogonal. */
export function CaseButton({variant='secondary',size='md',className='',type='button',loading=false,disabled,children,leadingIcon,trailingIcon,...props}:Props){
 const resolved:ButtonVariant=variant==='icon'?'icon':variant==='ghost'?'ghost':variant==='danger'?'danger':variant==='glass'?'glass':variant==='primary'?'primary':'secondary';
 return <button {...props} type={type} disabled={disabled||loading} aria-busy={loading||undefined} className={`ui-button ui-button--${resolved} ui-button--${size}${loading?' is-loading':''}${className?` ${className}`:''}`}>
  {loading?<span className="ui-button__spinner" aria-hidden="true"/>:leadingIcon&&<span className="ui-button__icon" aria-hidden="true">{leadingIcon}</span>}
  <span className="ui-button__label">{children}</span>
  {!loading&&(trailingIcon??(resolved==='primary'?<span className="ui-button__icon ui-button__arrow"><Arrow/></span>:null))}
 </button>;
}
