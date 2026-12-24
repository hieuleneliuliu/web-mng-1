import type { GameState } from './state.ts';
import { clearActivePlaytestLog, enablePlaytestRecording, PLAYTEST_SESSION_KEY, readActivePlaytestConsent, readPlaytestEventsForConsent, type KeyValueStorage } from './playtestStorage.ts';
export { PLAYTEST_SESSION_KEY } from './playtestStorage.ts';
export const PLAYTEST_CONSENT_EVENT='tach-tra:playtest-consent-change';
export type { PlaytestConsent } from './playtestStorage.ts';
export function readPlaytestConsent(){return readActivePlaytestConsent();}
export function enablePlaytestConsent(participantCode:string,now=Date.now()):boolean{
 try{const ok=enablePlaytestRecording(participantCode,globalThis.sessionStorage,globalThis.localStorage,now);if(ok)globalThis.dispatchEvent?.(new Event(PLAYTEST_CONSENT_EVENT));return ok;}catch{return false;}
}
export function disablePlaytestConsent():boolean{
 let ok=false;try{ok=clearActivePlaytestLog(globalThis.sessionStorage,globalThis.localStorage);}catch{}try{globalThis.dispatchEvent?.(new Event(PLAYTEST_CONSENT_EVENT));}catch{}return ok;
}
export function isPlaytestRecordingEnabled(){return readPlaytestConsent()!==null;}

const stageName:Record<string,string>={scene:'Khám hiện trường',interrogate:'Thẩm vấn',board:'Bảng vật chứng',deduction:'Suy luận',accuse:'Kết luận',ending:'Kết thúc'};
function eventTime(entry:any,fallback:number){const parsed=Date.parse(entry?.wallTime??'');return Number.isFinite(parsed)?parsed:fallback+Math.max(0,Number(entry?.atSecond)||0)*1000;}
function getEvidenceInspectionSeconds(state:GameState,end:number,events:any[]){ 
 let openedAt:number|null=null,total=0,visits=0;
 for(const entry of events){
  const at=eventTime(entry,state.startedAt??end);
  if(entry.type==='evidence_inspector_open'&&openedAt===null){openedAt=at;visits++;}
  else if(entry.type==='evidence_inspector_close'&&openedAt!==null){total+=Math.max(0,Math.floor((at-openedAt)/1000));openedAt=null;}
 }
 if(openedAt!==null)total+=Math.max(0,Math.floor((end-openedAt)/1000));
 return{seconds:total,visits};
}
function getStageElapsed(state:GameState,end:number,events:any[]){
 const entries=events.filter(item=>item?.type==='stage_enter'&&stageName[item.detail]);
 const result:Record<string,number>={};let current=entries[0]?.detail??'scene';let cursor=state.startedAt??end;
 for(const entry of entries){const at=eventTime(entry,state.startedAt??end);if(at<cursor)continue;if(entry.detail===current)continue;
  if(stageName[current])result[stageName[current]]=(result[stageName[current]]??0)+Math.max(0,Math.floor((at-cursor)/1000));
  current=entry.detail;cursor=at;
 }
 if(stageName[current])result[stageName[current]]=(result[stageName[current]]??0)+Math.max(0,Math.floor((end-cursor)/1000));
 return result;
}
export function selectPlaytestLog(state:GameState,exportedAt=new Date().toISOString(),consent=readPlaytestConsent(),playtestStorage?:Pick<KeyValueStorage,'getItem'>){
 if(!consent)return null;
 const now=Date.parse(exportedAt);const end=state.endedAt??(Number.isFinite(now)?now:Date.now());
 const elapsed=state.startedAt?Math.max(0,Math.floor((end-state.startedAt)/1000)):0;
 const h=Math.floor(elapsed/3600),m=Math.floor((elapsed%3600)/60),s=elapsed%60;const p=(n:number)=>String(n).padStart(2,'0');
 const storedEvents=consent?readPlaytestEventsForConsent(consent,playtestStorage):[];
 const events=(storedEvents.length?storedEvents:state.log??[]) as any[];
 return{ 
  schemaVersion:2,game:'Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ',participantCode:consent.participantCode,exportedAt,
  consentedAt:new Date(consent.consentedAt).toISOString(),startedAt:state.startedAt?new Date(state.startedAt).toISOString():null,completedAt:state.endedAt?new Date(state.endedAt).toISOString():null,
  elapsedSeconds:elapsed,durationFormatted:h?`${h}:${p(m)}:${p(s)}`:`${p(m)}:${p(s)}`,activeTimeSeconds:null,activeTimeNote:'Không đo active time: lượt này không có bộ đếm focus/visibility đáng tin cậy; không suy diễn thời gian tab ẩn hoặc thời gian nghỉ.',
  briefingConsentToStartSeconds:state.startedAt?Math.max(0,Math.floor((state.startedAt-consent.consentedAt)/1000)):null,
  stageElapsedSeconds:getStageElapsed(state,end,events),evidenceInspection:getEvidenceInspectionSeconds(state,end,events),stageVisits:events.filter(event=>event?.type==='stage_enter').map(event=>({stage:stageName[event.detail]??event.detail,atSecond:event.atSecond})),
  solved:!!state.endedAt,completedStages:Object.keys(stageName).filter(stage=>stage!=='ending'&&((stage==='scene'&&Object.values(state.sceneFound).some(Boolean))||(stage==='interrogate'&&Object.values(state.topicsDone).some(Boolean))||(stage==='board'&&state.boardLinks.length>0)||(stage==='deduction'&&state.deductionSolved.length>0)||(stage==='accuse'&&!!state.endedAt))),
  scenesFound:Object.keys(state.sceneFound).filter(id=>state.sceneFound[id]),evidenceCollected:Object.keys(state.evidence).filter(id=>state.evidence[id]),topicsCompleted:Object.keys(state.topicsDone).filter(id=>state.topicsDone[id]),
  boardLinks:state.boardLinks||[],wrongBoardLinks:state.stats.boardWrong||0,deductionsSolved:state.deductionSolved,wrongDeductionAttempts:state.stats.deductionWrong,wrongFinalAttempts:state.stats.finalWrong,lockedTopicClicks:state.stats.lockedClicks,
  progressAtExport:{currentView:state.view,started:state.started,solved:!!state.endedAt,sceneCount:Object.values(state.sceneFound).filter(Boolean).length,evidenceCount:Object.values(state.evidence).filter(Boolean).length,topicCount:Object.values(state.topicsDone).filter(Boolean).length,deductionsSolved:state.deductionSolved.length,boardLinks:state.boardLinks.length},events
 };
}
