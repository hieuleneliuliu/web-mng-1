import type { GameState } from './state';

export const PLAYTEST_STORAGE_KEY='tach-tra-playtest-v1';
export const PLAYTEST_SESSION_KEY='tach-tra-playtest-consent-v1';
export const LEGACY_GAME_SAVE_BACKUP_KEY='tach-tra-cuoi-cung-v1-legacy-backup-v1';
export const PLAYTEST_STORAGE_VERSION=1;
export const GAME_SAVE_VERSION=2;
export const legacyBackupKeyFor=(raw:string)=>`${LEGACY_GAME_SAVE_BACKUP_KEY}:${hash(raw)}`;

export interface PlaytestEvent { atSecond:number; wallTime:string; type:string; detail:string }
export interface PlaytestRecord {
 recordId:string; participantCode:string|null; consentedAt:number|null; consentStatus:'active'|'withdrawn'|'legacy-unassigned'; events:unknown[];
}
export interface LegacyPlaytestArchive { archiveId:string; sourceKey:string; sourceSaveVersion:number|null; migratedAt:string; sourceRaw:string; participantCode:null; events:unknown[] }
export interface PlaytestStorageEnvelope { schemaVersion:1; records:PlaytestRecord[]; legacyArchives:LegacyPlaytestArchive[] }
export interface PlaytestConsent { enabled:true; participantCode:string; consentedAt:number; recordId:string }
export interface KeyValueStorage { getItem(key:string):string|null; setItem(key:string,value:string):void; removeItem?(key:string):void }

export class PlaytestStorageError extends Error { constructor(message:string){super(message);this.name='PlaytestStorageError';} }
export const emptyPlaytestStorage=():PlaytestStorageEnvelope=>({schemaVersion:PLAYTEST_STORAGE_VERSION,records:[],legacyArchives:[]});
const validCode=(code:string)=>/^P\d{2,}$/i.test(code.trim());
function parseEnvelope(raw:string):PlaytestStorageEnvelope{
 let value:any;try{value=JSON.parse(raw);}catch{throw new PlaytestStorageError('Tệp lưu playtest bị lỗi JSON; dữ liệu nguồn được giữ nguyên.');}
 if(!value||value.schemaVersion!==PLAYTEST_STORAGE_VERSION||!Array.isArray(value.records)||!Array.isArray(value.legacyArchives))throw new PlaytestStorageError('Phiên bản/cấu trúc lưu playtest không được hỗ trợ; dữ liệu nguồn được giữ nguyên.');
 for(const record of value.records){if(!record||typeof record.recordId!=='string'||!Array.isArray(record.events)||!['active','withdrawn','legacy-unassigned'].includes(record.consentStatus)||!(record.participantCode===null||typeof record.participantCode==='string'))throw new PlaytestStorageError('Bản ghi playtest không hợp lệ; dữ liệu nguồn được giữ nguyên.');}
 for(const archive of value.legacyArchives){if(!archive||typeof archive.archiveId!=='string'||typeof archive.sourceRaw!=='string'||!Array.isArray(archive.events)||archive.participantCode!==null)throw new PlaytestStorageError('Kho log cũ bị lỗi cấu trúc; dữ liệu nguồn được giữ nguyên.');}
 return value as PlaytestStorageEnvelope;
}
export function readPlaytestStorage(storage:Pick<KeyValueStorage,'getItem'>=globalThis.localStorage){
 let raw:string|null;try{raw=storage.getItem(PLAYTEST_STORAGE_KEY);}catch{throw new PlaytestStorageError('Không thể đọc bộ nhớ playtest của trình duyệt.');}
 return raw===null?emptyPlaytestStorage():parseEnvelope(raw);
}
function writeVerified(storage:KeyValueStorage,envelope:PlaytestStorageEnvelope){
 let encoded:string;try{encoded=JSON.stringify(envelope);storage.setItem(PLAYTEST_STORAGE_KEY,encoded);}catch{throw new PlaytestStorageError('Không thể ghi kho playtest; save nguồn chưa bị xóa.');}
 let check:string|null;try{check=storage.getItem(PLAYTEST_STORAGE_KEY);}catch{throw new PlaytestStorageError('Không xác minh được kho playtest; save nguồn vẫn được giữ.');}
 if(check!==encoded)throw new PlaytestStorageError('Xác minh kho playtest thất bại; save nguồn vẫn được giữ.');
 return encoded;
}
function hash(value:string){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16);}

/** Sao chép log legacy sang kho tách biệt, lưu bản save thô làm backup, rồi mới loại log khỏi key gameplay. */
export function migrateLegacyPlaytestLog(storage:KeyValueStorage,gameKey='tach-tra-cuoi-cung-v1',now=new Date().toISOString()):{migrated:boolean;error:string|null}{
 let raw:string|null;try{raw=storage.getItem(gameKey);}catch{return{migrated:false,error:'Không thể đọc save gameplay cũ.'};}
 if(raw===null)return{migrated:false,error:null};
 let old:any;try{old=JSON.parse(raw);}catch{return{migrated:false,error:'Save gameplay không phải JSON hợp lệ; đã giữ nguyên dữ liệu nguồn.'};}
 if(!old||typeof old!=='object'||Array.isArray(old))return{migrated:false,error:'Cấu trúc save gameplay không hợp lệ; đã giữ nguyên dữ liệu nguồn.'};
 if(Object.hasOwn(old,'saveVersion')&&(!Number.isInteger(old.saveVersion)||old.saveVersion<1||old.saveVersion>GAME_SAVE_VERSION))return{migrated:false,error:'Phiên bản save gameplay không được hỗ trợ; đã giữ nguyên dữ liệu nguồn.'};
 for(const key of ['started'])if(key in old&&typeof old[key]!=='boolean')return{migrated:false,error:`Trường ${key} trong save lỗi; dữ liệu nguồn được giữ nguyên.`};
 for(const key of ['startedAt','endedAt'])if(key in old&&old[key]!==null&&(typeof old[key]!=='number'||!Number.isFinite(old[key])))return{migrated:false,error:`Mốc ${key} trong save lỗi; dữ liệu nguồn được giữ nguyên.`};
 for(const key of ['view','currentSuspect'])if(key in old&&typeof old[key]!=='string')return{migrated:false,error:`Trường ${key} trong save lỗi; dữ liệu nguồn được giữ nguyên.`};
 for(const key of ['sceneFound','evidence','evidenceSeen','topicsDone','flags','transcripts','accuseSel','stats'])if(key in old&&(!old[key]||typeof old[key]!=='object'||Array.isArray(old[key])))return{migrated:false,error:`Cấu trúc ${key} trong save lỗi; dữ liệu nguồn được giữ nguyên.`};
 for(const key of ['deductionSolved','boardLinks','accuseFeedback'])if(key in old&&!Array.isArray(old[key]))return{migrated:false,error:`Danh sách ${key} trong save lỗi; dữ liệu nguồn được giữ nguyên.`};
 if(!Object.hasOwn(old,'log'))return{migrated:false,error:null};
 if(!Array.isArray(old.log))return{migrated:false,error:'Trường log legacy không phải danh sách; đã giữ nguyên save nguồn.'};
 try{
  const backupKey=legacyBackupKeyFor(raw);const backup=storage.getItem(backupKey);
  if(backup!==null&&backup!==raw)throw new PlaytestStorageError('Backup legacy đã tồn tại với nội dung khác; không ghi đè backup hoặc save nguồn.');
  if(backup===null){storage.setItem(backupKey,raw);if(storage.getItem(backupKey)!==raw)throw new PlaytestStorageError('Không xác minh được backup legacy; save nguồn vẫn được giữ.');}
  const envelope=readPlaytestStorage(storage);
  const archiveId=`${gameKey}:${hash(raw)}`;
  if(!envelope.legacyArchives.some(item=>item.archiveId===archiveId))envelope.legacyArchives.push({archiveId,sourceKey:gameKey,sourceSaveVersion:typeof old.saveVersion==='number'?old.saveVersion:null,migratedAt:now,sourceRaw:raw,participantCode:null,events:old.log});
  writeVerified(storage,envelope);
  const cleaned={...old};delete cleaned.log;cleaned.saveVersion=GAME_SAVE_VERSION;
  const cleanedRaw=JSON.stringify(cleaned);
  try{storage.setItem(gameKey,cleanedRaw);}catch{throw new PlaytestStorageError('Đã sao lưu log cũ nhưng không thể cập nhật save gameplay; dữ liệu nguồn đã có backup.');}
  if(storage.getItem(gameKey)!==cleanedRaw)throw new PlaytestStorageError('Không xác minh được save đã tách; dữ liệu gốc có thể khôi phục từ backup legacy.');
  return{migrated:true,error:null};
 }catch(error){return{migrated:false,error:error instanceof Error?error.message:'Migration thất bại; dữ liệu nguồn được giữ nguyên.'};}
}

export function readActivePlaytestConsent(session:Pick<KeyValueStorage,'getItem'>=globalThis.sessionStorage,storage:Pick<KeyValueStorage,'getItem'>=globalThis.localStorage):PlaytestConsent|null{
 try{
  const raw=session.getItem(PLAYTEST_SESSION_KEY);if(!raw)return null;
  const value=JSON.parse(raw) as Partial<PlaytestConsent>;
  if(value.enabled!==true||typeof value.participantCode!=='string'||!validCode(value.participantCode)||typeof value.consentedAt!=='number'||typeof value.recordId!=='string')return null;
  const envelope=readPlaytestStorage(storage);const record=envelope.records.find(item=>item.recordId===value.recordId);
  if(!record||record.consentStatus!=='active'||record.participantCode!==value.participantCode.toUpperCase()||record.consentedAt!==value.consentedAt)return null;
  return value as PlaytestConsent;
 }catch{return null;}
}
function writeSessionConsent(session:KeyValueStorage,consent:PlaytestConsent){try{session.setItem(PLAYTEST_SESSION_KEY,JSON.stringify(consent));return session.getItem(PLAYTEST_SESSION_KEY)===JSON.stringify(consent);}catch{return false;}}
function newRecordId(now:number){const random=globalThis.crypto?.randomUUID?.();return random??`pt-${now}-${Math.random().toString(36).slice(2,10)}`;}
export function enablePlaytestRecording(code:string,session:KeyValueStorage=globalThis.sessionStorage,storage:KeyValueStorage=globalThis.localStorage,now=Date.now()):boolean{
 const participantCode=code.trim().toUpperCase();if(!validCode(participantCode))return false;
 try{
  const active=readActivePlaytestConsent(session,storage);if(active?.participantCode===participantCode)return true;
  const envelope=readPlaytestStorage(storage);const consent:PlaytestConsent={enabled:true,participantCode,consentedAt:now,recordId:newRecordId(now)};
  envelope.records.push({...consent,consentStatus:'active',events:[]});writeVerified(storage,envelope);
  if(!writeSessionConsent(session,consent)){const latest=readPlaytestStorage(storage);const record=latest.records.find(item=>item.recordId===consent.recordId);if(record){record.consentStatus='withdrawn';record.events=[];writeVerified(storage,latest);}return false;}
  return true;
 }catch{return false;}
}
export function appendActivePlaytestEvent(event:unknown,session:Pick<KeyValueStorage,'getItem'>=globalThis.sessionStorage,storage:KeyValueStorage=globalThis.localStorage):void{
 const consent=readActivePlaytestConsent(session,storage);if(!consent)return;
 const envelope=readPlaytestStorage(storage);const record=envelope.records.find(item=>item.recordId===consent.recordId);
 if(!record)throw new PlaytestStorageError('Không tìm thấy bản ghi playtest đang đồng ý; sự kiện chưa được lưu.');
 record.events.push(event);writeVerified(storage,envelope);
}
export function readPlaytestEventsForConsent(consent:PlaytestConsent,storage:Pick<KeyValueStorage,'getItem'>=globalThis.localStorage):unknown[]{
 try{const envelope=readPlaytestStorage(storage);return envelope.records.find(item=>item.recordId===consent.recordId)?.events??[];}catch{return[];}
}
export function readActivePlaytestEvents(consent=readActivePlaytestConsent()):unknown[]{
 return consent?readPlaytestEventsForConsent(consent):[];
}
export function clearActivePlaytestLog(session:KeyValueStorage=globalThis.sessionStorage,storage:KeyValueStorage=globalThis.localStorage):boolean{
 let dataCleared=true;let hadSessionConsent=false;try{hadSessionConsent=session.getItem(PLAYTEST_SESSION_KEY)!==null;}catch{dataCleared=false;}
 const consent=readActivePlaytestConsent(session,storage);if(hadSessionConsent&&!consent)dataCleared=false;
 try{if(consent){const envelope=readPlaytestStorage(storage);const record=envelope.records.find(item=>item.recordId===consent.recordId);if(!record)throw new PlaytestStorageError('Không tìm thấy record consent để xóa; dữ liệu không bị gán/xóa nhầm.');record.events=[];record.consentStatus='withdrawn';writeVerified(storage,envelope);}}catch{dataCleared=false;}
 let consentDisabled=false;try{session.removeItem?.(PLAYTEST_SESSION_KEY);consentDisabled=session.getItem(PLAYTEST_SESSION_KEY)===null;}catch{}
 return dataCleared&&consentDisabled;
}
export function restorePlaytestEventsIntoState(state:GameState,session:Pick<KeyValueStorage,'getItem'>=globalThis.sessionStorage,storage:Pick<KeyValueStorage,'getItem'>=globalThis.localStorage):GameState{
 const consent=readActivePlaytestConsent(session,storage);if(!consent)return{...state,log:[]};
 try{return{...state,log:readPlaytestEventsForConsent(consent,storage)};}catch{return{...state,log:[]};}
}
export function restoreLegacyGameplaySave(storage:KeyValueStorage,backupRaw:string,gameKey='tach-tra-cuoi-cung-v1'):{restored:boolean;error:string|null}{
 const backupKey=legacyBackupKeyFor(backupRaw);try{if(storage.getItem(backupKey)!==backupRaw)return{restored:false,error:'Không khớp backup đã xác minh; save hiện tại không bị thay đổi.'};storage.setItem(gameKey,backupRaw);if(storage.getItem(gameKey)!==backupRaw)return{restored:false,error:'Không thể xác minh phục hồi; bản backup vẫn được giữ.'};return{restored:true,error:null};}catch{return{restored:false,error:'Không thể phục hồi backup; mọi bản nguồn/backup vẫn được giữ.'};}
}
export function exportLegacyPlaytestArchives(storage:Pick<KeyValueStorage,'getItem'>=globalThis.localStorage){return readPlaytestStorage(storage).legacyArchives;}
