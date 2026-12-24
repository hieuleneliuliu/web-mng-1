import type { GameAction, GameState, GameStore } from './state';
import { getDeductionGateMissing, checkDeductionAnswer, evaluateAccusation, isTopicLocked, validateBoardLink } from './rules.ts';
import { resolveTopicAttempt, type DialogueTopic } from './dialogue.ts';
import { isPlaytestRecordingEnabled } from './playtest.ts';

export interface GameplayData {
  scenes: {id:string; label:string; evidence?:string[]}[];
  evidence: Record<string,{name:string}>;
  suspects: {id:string; name:string; topics:DialogueTopic[]}[];
  deductions: {id:string; options:{correct?:boolean; text?:string; wrong?:string}[]}[];
  boardConnections:{id:string;a:string;b:string}[];
  accusation:{correct:Record<string,string>;feedback:Record<string,string>};
}
/** Điều phối gameplay thuần theo store/action. Side effects UI/audio/persistence không nằm trong domain này. */
export function createGameplay(data: GameplayData, store: Pick<GameStore,'getState'|'dispatch'|'reset'|'isPersistenceBlocked'|'getPersistenceError'>) {
  const emit=(action:GameAction)=>store.dispatch(action);
  const state=()=>store.getState();
  const log=(type:string,detail:string)=>{if(!isPlaytestRecordingEnabled())return;const s=state();emit({type:'event/log',entry:{atSecond:s.startedAt?Math.max(0,Math.floor(((s.endedAt??Date.now())-s.startedAt)/1000)):0,wallTime:new Date().toISOString(),type,detail}});};
  const clearPlaytestLog=()=>emit({type:'event/clear'});
  function discoverHotspot(id:string) {
    const scene=data.scenes.find(item=>item.id===id); if(!scene)return {ok:false as const, evidence:[] as string[]};
    const current=state(); const first=!current.sceneFound[id];
    const evidence=(scene.evidence??[]).filter(eid=>!!data.evidence[eid]&&!current.evidence[eid]);
    emit({type:'scene/examine',sceneId:id,evidenceIds:evidence});
    for(const evidenceId of evidence)log('evidence',data.evidence[evidenceId].name);
    if(first)log('scene_examined',scene.label);
    return {ok:true as const, first, evidence};
  }
  function grantEvidence(id:string) { if(!data.evidence[id])return false;const before=state().evidence[id];emit({type:'evidence/grant',evidenceId:id});if(!before)log('evidence',data.evidence[id].name);return !before; }
  function selectSuspect(id:string) { const suspect=data.suspects.find(item=>item.id===id);if(!suspect)return false;emit({type:'suspect/select',suspectId:id});log('suspect_selected',suspect.name);return true; }
  function completeTopic(suspectId:string,topicId:string) {
    const suspect=data.suspects.find(item=>item.id===suspectId);const topic=suspect?.topics.find(item=>item.id===topicId);if(!suspect||!topic)return {status:'invalid' as const};
    const result=resolveTopicAttempt(state(),topic);
    if(result.status==='ready') {
      const question=result.transcript.find((entry:any)=>entry.w==='you');
      if(question&&result.confrontation&&topic.requiresEvidence)(question as any).attachmentId=topic.requiresEvidence;
      const replies=result.transcript.filter((entry:any)=>entry.w!=='heading'&&entry.w!=='you');
      emit({type:'transcript/append',suspectId,entries:question?[question]:[]});
      emit({type:'chat/queue',suspectId,entries:replies});
      emit({type:'topic/complete',topicId,flag:result.flag});
      if(result.evidenceId)grantEvidence(result.evidenceId);
      log(result.confrontation?'confrontation':'interrogation',`${suspect.name} — ${topic.label}`);
    } else if(result.status==='locked') { emit({type:'topic/locked'});log('locked_topic',topic.label); }
    return result;
  }
  function advanceChat(suspectId:string) { const queue=state().chatQueues[suspectId]??[];if(!queue.length)return false;emit({type:'chat/advance',suspectId});return true; }
  function linkBoard(id:string) { const s=state();if(!validateBoardLink(data as unknown as Parameters<typeof validateBoardLink>[0],id,Object.keys(s.evidence).filter(e=>s.evidence[e])))return false;if(s.boardLinks.includes(id))return false;emit({type:'board/link',linkId:id});log('board_link',id);return true; }
  function removeBoardLink(id:string) { if(!state().boardLinks.includes(id))return false;emit({type:'board/unlink',linkId:id});log('board_unlink',id);return true; }
  function rejectBoardPair(a='',b='') { emit({type:'board/reject'});log('board_link_wrong',`${a} ↔ ${b}`); }
  function submitDeduction() {
    const s=state();const id=data.deductions.find(d=>!s.deductionSolved.includes(d.id))?.id;
    if(!id||s.deductionSelection===null)return {status:'unavailable' as const};
    if(getDeductionGateMissing(s,data).length)return {status:'locked' as const};
    const ok=checkDeductionAnswer(data,id,s.deductionSelection);emit({type:'deduction/answer',deductionId:id,correct:ok});
    const current=data.deductions.find(d=>d.id===id)!;const option=current.options[s.deductionSelection];
    if(!ok)emit({type:'deduction/feedback',feedback:{type:'wrong',html:option?.wrong??'Hãy đối chiếu lại chứng cứ.'}});
    log(ok?'deduction_correct':'deduction_wrong',`${current.id} — ${option?.text??''}`);
    return {status:ok?'correct' as const:'wrong' as const,id};
  }
  function submitAccusation() {
    const s=state();
    if(getDeductionGateMissing(s,data).length||s.deductionSolved.length<data.deductions.length)return {status:'locked' as const,wrongs:[] as string[]};
    const verdict=evaluateAccusation(data.accusation,s.accuseSel);
    if(!verdict.complete)return {status:'incomplete' as const,wrongs:[] as string[]};
    if(!verdict.correct){emit({type:'accusation/wrong'});emit({type:'accusation/feedback',feedback:verdict.wrongs});log('final_wrong',JSON.stringify(s.accuseSel));return {status:'wrong' as const,wrongs:verdict.wrongs};}
    emit({type:'accusation/finish',endedAt:Date.now()});log('case_solved','Kết luận đúng: Bảo / thạch tín trong tách / che giấu biển thủ');log('stage_enter','ending');return {status:'correct' as const,wrongs:[] as string[]};
  }
  function markEvidenceViewed(id:string) { if(!state().evidence[id])return false;emit({type:'evidence/seen',evidenceId:id});return true; }
  function openEvidence(id:string) { if(!data.evidence[id]||!state().evidence[id])return false;emit({type:'evidence/open',evidenceId:id});markEvidenceViewed(id);log('evidence_inspector_open',id);return true; }
  function closeEvidence() { const id=state().activeEvidenceId;emit({type:'evidence/close'});if(id)log('evidence_inspector_close',id); }
  function selectAccusation(group:string,value:string) { if(!['killer','method','motive'].includes(group))return false;emit({type:'accusation/select',group,value});return true; }
  function selectDeduction(index:number) { const current=data.deductions.find(d=>!state().deductionSolved.includes(d.id));if(!current||!Number.isInteger(index)||index<0||index>=current.options.length)return false;emit({type:'deduction/select',index});return true; }
  function advanceDeduction() { emit({type:'deduction/advance'});return data.deductions.some(d=>!state().deductionSolved.includes(d.id)); }
  function canNavigate(view:string) {
    const s=state();if(!s.started)return false;
    if(!['scene','interrogate','board','deduction','accuse','ending'].includes(view))return false;
    if(view==='deduction'&&getDeductionGateMissing(s,data).length)return false;
    if(view==='accuse'&&(getDeductionGateMissing(s,data).length||s.deductionSolved.length<data.deductions.length))return false;
    if(view==='ending'&&!s.endedAt)return false;
    return true;
  }
  function navigate(view:string) { if(!canNavigate(view))return false;const changed=state().view!==view;emit({type:'view/set',view});if(changed)log('stage_enter',view);return true; }
  function start() { if(store.isPersistenceBlocked())return false;if(!state().started){emit({type:'game/start',startedAt:Date.now()});log('game_start','Mở hồ sơ vụ án');}return navigate(state().view==='intro'?'scene':state().view); }
  function continueGame() { const s=state();if(store.isPersistenceBlocked())return {status:'invalid-save' as const};if(!s.started)return {status:'no-save' as const};return {status:navigate(s.endedAt?'ending':s.view==='intro'?'scene':s.view)?'continued' as const:'blocked' as const}; }
  function hasInvalidSave() { return store.isPersistenceBlocked(); }
  function getPersistenceError() { return store.getPersistenceError(); }
  function completeCase() { return submitAccusation().status==='correct'; }
  return {discoverHotspot,grantEvidence,markEvidenceViewed,advanceChat,openEvidence,closeEvidence,selectSuspect,completeTopic,linkBoard,removeBoardLink,rejectBoardPair,submitDeduction,selectDeduction,advanceDeduction,selectAccusation,submitAccusation,completeCase,canNavigate,navigate,start,continueGame,hasInvalidSave,getPersistenceError,reset:()=>store.reset(),clearPlaytestLog, isTopicLocked:(topic:DialogueTopic)=>isTopicLocked(topic,state().evidence)};
}
