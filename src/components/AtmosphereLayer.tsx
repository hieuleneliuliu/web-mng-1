import { useEffect, useState } from 'react';
const ATMOSPHERE_KEY='tach-tra-ambient-v1';
function readAtmosphere(){try{return localStorage.getItem(ATMOSPHERE_KEY)!=='off'}catch{return true}}
export function AtmosphereLayer() {
  const [enabled,setEnabled]=useState(readAtmosphere);
  useEffect(()=>{document.body.classList.toggle('ambient-off',!enabled);return()=>document.body.classList.remove('ambient-off')},[enabled]);
  useEffect(()=>{const toggle=()=>setEnabled(current=>{const next=!current;try{localStorage.setItem(ATMOSPHERE_KEY,next?'on':'off')}catch{}return next});window.addEventListener('case:atmosphere-toggle',toggle);return()=>window.removeEventListener('case:atmosphere-toggle',toggle)},[]);
  return <div className={`atmosphere-layer${enabled?'':' is-off'}`} aria-hidden="true"><span/><span/><span/></div>;
}
