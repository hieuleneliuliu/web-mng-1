import test from 'node:test';
import assert from 'node:assert/strict';
import { initialGameState, gameReducer, normalizeGameState, loadGameState, saveGameState, createGameStore, SAVE_NAMESPACE } from '../src/game/state.ts';
import { resolveBoardPair, validateBoardLink, checkDeductionAnswer, evaluateAccusation, isTopicLocked } from '../src/game/rules.ts';
import { selectCompletionPercent, selectSceneProgress } from '../src/game/selectors.ts';
import { resolveTopicAttempt } from '../src/game/dialogue.ts';
import { getDeductionGateMissing } from '../src/game/rules.ts';
import { createGameplay } from '../src/game/gameplay.ts';
import { selectPlaytestLog } from '../src/game/playtest.ts';
import { PLAYTEST_STORAGE_KEY, PLAYTEST_SESSION_KEY, legacyBackupKeyFor, migrateLegacyPlaytestLog, readPlaytestStorage, readActivePlaytestConsent, enablePlaytestRecording, appendActivePlaytestEvent, clearActivePlaytestLog, restoreLegacyGameplaySave } from '../src/game/playtestStorage.ts';

class MemoryStorage {
 constructor(seed={}){this.values=new Map(Object.entries(seed));}
 getItem(key){return this.values.has(key)?this.values.get(key):null;}
 setItem(key,value){this.values.set(key,String(value));}
 removeItem(key){this.values.delete(key);}
}

const data = {
  evidence: { labTea: { name:'Tách trà' }, cabinetLog:{name:'Nhật ký tủ'} },
  scenes:[{id:'tea'},{id:'cabinet'}],
  boardConnections:[{id:'tea-log',a:'labTea',b:'cabinetLog',label:'',insight:'Cùng một nguồn độc'}],
  deductions:[{id:'method',options:[{correct:false},{correct:true}]}],
  suspects:[{topics:[{},{}]}],
  accusation:{correct:{killer:'bao',method:'teaDrop',motive:'theft'},feedback:{killerWrong:'Sai hung thủ',methodWrong:'Sai cách',motiveWrong:'Sai động cơ'}}
};

test('Reducer khám scene và cấp vật chứng bất biến',()=>{
 const before=initialGameState();const next=gameReducer(before,{type:'scene/examine',sceneId:'tea',evidenceIds:['labTea']});
 assert.equal(before.sceneFound.tea,undefined);assert.equal(next.sceneFound.tea,true);assert.equal(next.selectedScene,'tea');assert.equal(next.evidence.labTea,true);
});
test('Reducer quản lý vật chứng, chủ đề, điều hướng và bảng ghim',()=>{
 let s=initialGameState();s=gameReducer(s,{type:'evidence/seen',evidenceId:'labTea'});s=gameReducer(s,{type:'topic/complete',topicId:'mai-tea',flag:'maiTeaDone'});s=gameReducer(s,{type:'board/link',linkId:'tea-log'});s=gameReducer(s,{type:'view/set',view:'board'});
 assert.equal(s.evidenceSeen.labTea,true);assert.equal(s.topicsDone['mai-tea'],true);assert.equal(s.flags.maiTeaDone,true);assert.deepEqual(s.boardLinks,['tea-log']);assert.equal(s.view,'board');
 s=gameReducer(s,{type:'board/reject'});assert.equal(s.stats.boardWrong,1);s=gameReducer(s,{type:'board/unlink',linkId:'tea-log'});assert.deepEqual(s.boardLinks,[]);
});
test('Quy tắc bảng ghim chỉ chấp nhận cặp chuẩn và vật chứng đã thu thập',()=>{
 assert.equal(resolveBoardPair(data,'labTea','cabinetLog')?.id,'tea-log');assert.equal(resolveBoardPair(data,'cabinetLog','labTea')?.id,'tea-log');assert.equal(resolveBoardPair(data,'labTea','labTea'),null);
 assert.equal(validateBoardLink(data,'tea-log',['labTea','cabinetLog']),true);assert.equal(validateBoardLink(data,'tea-log',['labTea']),false);
});
test('Quy tắc suy luận, khóa chủ đề và cáo buộc đúng/sai',()=>{
 assert.equal(checkDeductionAnswer(data,'method',1),true);assert.equal(checkDeductionAnswer(data,'method',0),false);
 assert.equal(isTopicLocked({requiresEvidence:'labTea'},{labTea:false}),true);assert.equal(isTopicLocked({requiresEvidence:'labTea'},{labTea:true}),false);
 assert.deepEqual(evaluateAccusation(data.accusation,{killer:'bao',method:'teaDrop',motive:'theft'}),{complete:true,correct:true,wrongs:[]});
 assert.deepEqual(evaluateAccusation(data.accusation,{killer:'mai',method:'pot',motive:'debt'}).wrongs,['Sai hung thủ','Sai cách','Sai động cơ']);
 assert.equal(evaluateAccusation(data.accusation,{killer:'bao'}).complete,false);
});
test('Persistence khôi phục save cũ, trường thiếu và round-trip không làm mất dữ liệu',()=>{
 const old={started:true,startedAt:123,view:'board',sceneFound:{tea:true},evidence:{labTea:true},boardLinks:['tea-log'],stats:{finalWrong:2},customField:'keep'};
 const restored=normalizeGameState(old);assert.equal(restored.started,true);assert.equal(restored.boardLinks[0],'tea-log');assert.equal(restored.accuseFeedback.length,0);assert.equal(restored.stats.finalWrong,2);assert.equal(restored.stats.boardWrong,0);assert.equal(restored.customField,'keep');
 let stored=null;const storage={getItem:key=>key===SAVE_NAMESPACE?stored:null,setItem:(key,value)=>{if(key===SAVE_NAMESPACE)stored=value;}};
 saveGameState(storage,restored);const loaded=loadGameState(storage);assert.deepEqual(loaded,{...restored,saveVersion:2});assert.equal(JSON.parse(stored).log,undefined);assert.equal(JSON.parse(stored).saveVersion,2);assert.equal(loadGameState({getItem:()=>'{bad'}).started,false);
});
test('Luồng dialogue phân biệt chủ đề đã hỏi, bị khóa và sẵn sàng',()=>{
 const s=initialGameState();const topic={id:'bao-camera',label:'Camera',present:true,requiresEvidence:'camera',responses:[{w:'suspect',t:'Tôi đã quay lại.'}],flag:'baoReturned',grantsEvidence:'phoneLog'};
 assert.equal(resolveTopicAttempt(s,topic).status,'locked');
 s.evidence.camera=true;const ready=resolveTopicAttempt(s,topic);assert.equal(ready.status,'ready');assert.equal(ready.confrontation,true);assert.equal(ready.flag,'baoReturned');assert.equal(ready.evidenceId,'phoneLog');assert.equal(ready.transcript.length,2);
 s.topicsDone[topic.id]=true;assert.equal(resolveTopicAttempt(s,topic).status,'already-complete');
});
test('Điều kiện mở suy luận giữ đúng các mốc bắt buộc của vụ án',()=>{
 const missing=getDeductionGateMissing(initialGameState(),{scenes:[{id:'body',label:'Bàn làm việc'}],evidence:{bodyReport:{name:'Khám nghiệm'},labTea:{name:'Trà'},ledger:{name:'Sổ quỹ'},memo:{name:'Giấy kiểm kê'},cabinetLog:{name:'Tủ độc'},phoneLog:{name:'Điện thoại'},camera:{name:'Camera'},glove:{name:'Găng tay'},windowMark:{name:'Cửa sổ'}}});
 assert.ok(missing.includes('Khám hiện trường: Bàn làm việc'));assert.ok(missing.includes('Thẩm vấn bà Mai về cách pha trà tối qua'));assert.ok(missing.includes('Đưa ảnh camera 20:24 đối chất với Bảo'));
});
test('Save lỗi không bị tự ghi đè; service chặn start/continue đến khi reset tường minh',()=>{
 let raw='{broken';const storage={getItem:()=>raw,setItem:(key,value)=>{raw=value;}};const store=createGameStore(storage);const service=createGameplay(data,store);
 assert.equal(service.hasInvalidSave(),true);assert.equal(service.start(),false);assert.equal(service.continueGame().status,'invalid-save');assert.equal(raw,'{broken');
 service.reset();assert.equal(JSON.parse(raw).started,false);assert.equal(service.hasInvalidSave(),false);assert.equal(service.start(),true);
});
test('Save JSON hợp lệ nhưng sai kiểu state cũng được giữ đến reset tường minh',()=>{
 let raw=JSON.stringify({started:true,evidence:'corrupt'});const storage={getItem:()=>raw,setItem:(_key,value)=>{raw=value;}};const store=createGameStore(storage);
 assert.equal(store.isPersistenceBlocked(),true);store.dispatch({type:'game/start',startedAt:5});assert.equal(JSON.parse(raw).evidence,'corrupt');store.reset();assert.equal(store.isPersistenceBlocked(),false);
});
test('Gameplay service nối discovery, topic resolver, board, navigation và cáo buộc vào store',()=>{
 const full={...data,scenes:[{id:'tea',label:'Trà',evidence:['labTea']},{id:'cabinet',label:'Tủ',evidence:['cabinetLog']}],suspects:[{id:'mai',name:'Mai',topics:[{id:'maiTea',label:'Cách pha',responses:[{w:'suspect',t:'...'}],flag:'maiTeaDone',grantsEvidence:'cabinetLog'}]}]};
 const storage={getItem:()=>null,setItem:()=>{}};const store=createGameStore(storage);const service=createGameplay(full,store);
 assert.equal(service.discoverHotspot('unknown').ok,false);assert.deepEqual(service.discoverHotspot('tea').evidence,['labTea']);assert.equal(store.getState().sceneFound.tea,true);
 service.selectSuspect('mai');const topic=service.completeTopic('mai','maiTea');assert.equal(topic.status,'ready');assert.equal(store.getState().topicsDone.maiTea,true);assert.equal(store.getState().evidence.cabinetLog,true);
 assert.equal(service.linkBoard('tea-log'),true);assert.equal(service.removeBoardLink('tea-log'),true);
 assert.equal(service.start(),true);assert.equal(store.getState().started,true);assert.equal(store.getState().view,'scene');assert.equal(service.continueGame().status,'continued');
 assert.equal(service.submitAccusation().status,'locked');service.reset();assert.equal(store.getState().started,false);
});
test('Game store là nguồn state duy nhất, phát thông báo và tự lưu action',()=>{
 let stored=null,notified=0;const storage={getItem:key=>key===SAVE_NAMESPACE?stored:null,setItem:(key,value)=>{if(key===SAVE_NAMESPACE)stored=value;}};
 const store=createGameStore(storage);const unsubscribe=store.subscribe(()=>notified++);const before=store.getState();
 store.dispatch({type:'game/start',startedAt:789});store.dispatch({type:'scene/examine',sceneId:'tea',evidenceIds:['labTea']});
 assert.notEqual(store.getState(),before);assert.equal(notified,2);assert.equal(JSON.parse(stored).evidence.labTea,true);
 const resumed=createGameStore(storage);assert.equal(resumed.getState().sceneFound.tea,true);assert.equal(resumed.getState().landingBoot,false);
 unsubscribe();store.reset();assert.equal(store.getState().started,false);assert.equal(JSON.parse(stored).started,false);
});
test('Selectors tính tiến độ từ state chuẩn',()=>{
 let s=initialGameState();s=gameReducer(s,{type:'scene/examine',sceneId:'tea',evidenceIds:['labTea']});
 assert.deepEqual(selectSceneProgress(s,data),{found:1,total:2});assert.equal(selectCompletionPercent(s,data),25);
});
test('Gameplay service chặn buộc tội và ending trước khi đủ gate cùng bốn suy luận',()=>{
 const storage={getItem:()=>null,setItem:()=>{}};const store=createGameStore(storage);const service=createGameplay(data,store);
 service.selectAccusation('killer',data.accusation.correct.killer);service.selectAccusation('method',data.accusation.correct.method);service.selectAccusation('motive',data.accusation.correct.motive);
 assert.equal(service.submitAccusation().status,'locked');assert.equal(service.completeCase(),false);assert.equal(store.getState().endedAt,null);assert.notEqual(store.getState().view,'ending');
});
test('Migration lưu log legacy thành archive không gán mã, backup chính xác và giữ save namespace',()=>{
 const event={type:'scene_examined',detail:'Hiện trường',atSecond:12,wallTime:'2025-01-01T00:00:12.000Z'};
 const original=JSON.stringify({started:true,startedAt:100,view:'scene',sceneFound:{tea:true},log:[event],customField:'preserve'});
 const storage=new MemoryStorage({[SAVE_NAMESPACE]:original});const session=new MemoryStorage({[PLAYTEST_SESSION_KEY]:JSON.stringify({enabled:true,participantCode:'P99',consentedAt:500})});
 const result=migrateLegacyPlaytestLog(storage,SAVE_NAMESPACE,'2025-01-02T00:00:00.000Z');
 assert.deepEqual(result,{migrated:true,error:null});assert.equal(storage.getItem(legacyBackupKeyFor(original)),original);
 const archived=readPlaytestStorage(storage).legacyArchives[0];assert.deepEqual(archived.events,[event]);assert.equal(archived.participantCode,null);assert.equal(archived.sourceRaw,original);
 const gameplay=JSON.parse(storage.getItem(SAVE_NAMESPACE));assert.equal(gameplay.log,undefined);assert.equal(gameplay.saveVersion,2);assert.equal(gameplay.customField,'preserve');
 assert.equal(readActivePlaytestConsent(session,storage),null);
 assert.deepEqual(migrateLegacyPlaytestLog(storage,SAVE_NAMESPACE),{migrated:false,error:null});assert.equal(readPlaytestStorage(storage).legacyArchives.length,1);
 const migratedRaw=storage.getItem(SAVE_NAMESPACE);assert.equal(restoreLegacyGameplaySave(storage,'not-the-verified-backup').restored,false);assert.equal(storage.getItem(SAVE_NAMESPACE),migratedRaw);
 assert.deepEqual(restoreLegacyGameplaySave(storage,original),{restored:true,error:null});assert.equal(storage.getItem(SAVE_NAMESPACE),original);
});
test('Migration lỗi hoặc storage playtest hỏng giữ nguyên save nguồn và chặn ghi',()=>{
 const original=JSON.stringify({started:true,startedAt:4,log:[{type:'scene_examined',detail:'old',atSecond:1,wallTime:'2025-01-01T00:00:01Z'}]});
 const storage=new MemoryStorage({[SAVE_NAMESPACE]:original,[PLAYTEST_STORAGE_KEY]:'{corrupt'});const session=new MemoryStorage();
 const result=migrateLegacyPlaytestLog(storage,SAVE_NAMESPACE);assert.equal(result.migrated,false);assert.ok(result.error);assert.equal(storage.getItem(SAVE_NAMESPACE),original);assert.equal(storage.getItem(PLAYTEST_STORAGE_KEY),'{corrupt');assert.equal(storage.getItem(legacyBackupKeyFor(original)),original);
 const store=createGameStore(storage,SAVE_NAMESPACE,session);assert.equal(store.isPersistenceBlocked(),true);assert.match(store.getPersistenceError(),/playtest|JSON|cấu trúc/i);store.dispatch({type:'game/start',startedAt:9});assert.equal(storage.getItem(SAVE_NAMESPACE),original);
});
test('Migration không tự xử lý version tương lai hoặc log malformed',()=>{
 for(const source of [JSON.stringify({saveVersion:99,log:[]}),JSON.stringify({saveVersion:1,log:'not-an-array'})]){
  const storage=new MemoryStorage({[SAVE_NAMESPACE]:source});const result=migrateLegacyPlaytestLog(storage,SAVE_NAMESPACE);
  assert.equal(result.migrated,false);assert.ok(result.error);assert.equal(storage.getItem(SAVE_NAMESPACE),source);assert.equal(storage.getItem(PLAYTEST_STORAGE_KEY),null);
 }
});
test('Save gameplay mới chỉ chứa tiến trình; consent tắt mặc định',()=>{
 const storage=new MemoryStorage();const session=new MemoryStorage();const store=createGameStore(storage,SAVE_NAMESPACE,session);
 store.dispatch({type:'game/start',startedAt:1});assert.equal(JSON.parse(storage.getItem(SAVE_NAMESPACE)).log,undefined);assert.equal(readActivePlaytestConsent(session,storage),null);assert.equal(readPlaytestStorage(storage).records.length,0);
});
test('Consent, export, reload, restart và opt-out dùng storage tách biệt không mất log',()=>{
 const storage=new MemoryStorage();const session=new MemoryStorage();assert.equal(readActivePlaytestConsent(session,storage),null);
 assert.equal(enablePlaytestRecording('P01',session,storage,1000),true);const consent=readActivePlaytestConsent(session,storage);assert.equal(consent.participantCode,'P01');
 const store=createGameStore(storage,SAVE_NAMESPACE,session);store.dispatch({type:'game/start',startedAt:1000});const event={type:'stage_enter',detail:'scene',atSecond:0,wallTime:'2025-01-01T00:00:01.000Z'};store.dispatch({type:'event/log',entry:event});
 assert.equal(JSON.parse(storage.getItem(SAVE_NAMESPACE)).log,undefined);assert.deepEqual(readPlaytestStorage(storage).records[0].events,[event]);
 const resumed=createGameStore(storage,SAVE_NAMESPACE,session);assert.deepEqual(resumed.getState().log,[event]);resumed.reset();assert.deepEqual(readPlaytestStorage(storage).records[0].events,[event]);
 const payload=selectPlaytestLog({...resumed.getState(),started:true,startedAt:1000,endedAt:2000},'2025-01-01T00:00:02.000Z',consent,storage);assert.deepEqual(payload.events,[event]);assert.equal(payload.participantCode,'P01');
 assert.equal(clearActivePlaytestLog(session,storage),true);assert.equal(readActivePlaytestConsent(session,storage),null);assert.equal(readPlaytestStorage(storage).records[0].events.length,0);assert.equal(readPlaytestStorage(storage).records[0].consentStatus,'withdrawn');appendActivePlaytestEvent({type:'late-event'},session,storage);assert.equal(readPlaytestStorage(storage).records[0].events.length,0);
});
test('Gameplay playtest logging tắt khi không có consent trong session',()=>{
 const store=createGameStore({getItem:()=>null,setItem:()=>{}});const service=createGameplay(data,store);
 assert.equal(service.start(),true);assert.deepEqual(store.getState().log,[]);
});
test('Playtest export yêu cầu consent, mã ẩn danh, thời lượng từng màn và không bịa active time',()=>{
 const s=initialGameState();s.started=true;s.startedAt=Date.parse('2025-01-01T00:00:00Z');s.endedAt=Date.parse('2025-01-01T00:02:00Z');
 s.log=[{type:'stage_enter',detail:'scene',atSecond:0,wallTime:'2025-01-01T00:00:00.000Z'},{type:'stage_enter',detail:'interrogate',atSecond:60,wallTime:'2025-01-01T00:01:00.000Z'}];
 assert.equal(selectPlaytestLog(s,'2025-01-01T00:02:00.000Z',null),null);
 const report=selectPlaytestLog(s,'2025-01-01T00:02:00.000Z',{enabled:true,participantCode:'P01',consentedAt:s.startedAt});
 assert.equal(report.participantCode,'P01');assert.equal(report.elapsedSeconds,120);assert.deepEqual(report.stageElapsedSeconds,{'Khám hiện trường':60,'Thẩm vấn':60});assert.equal(report.activeTimeSeconds,null);assert.equal(report.solved,true);
});
test('Reducer giữ phản hồi cáo buộc sai và hoàn tất đúng',()=>{
 let s=initialGameState();s=gameReducer(s,{type:'accusation/wrong'});s=gameReducer(s,{type:'accusation/feedback',feedback:['Kiểm tra lại']});assert.equal(s.stats.finalWrong,1);assert.deepEqual(s.accuseFeedback,['Kiểm tra lại']);
 s=gameReducer(s,{type:'accusation/finish',endedAt:456});assert.equal(s.endedAt,456);assert.equal(s.view,'ending');assert.deepEqual(s.accuseFeedback,[]);
});
test('Chat giữ một lượt trả lời, xếp phần hội thoại kế tiếp và khôi phục tiến trình từ save',()=>{
 const full={...data,suspects:[{id:'mai',name:'Mai',topics:[{id:'maiTea',label:'Pha trà',responses:[{w:'you',t:'Bà pha trà thế nào?'},{w:'suspect',t:'Tôi đun ấm trà.'},{w:'suspect',t:'Tôi rót tách cho ông ấy.'},{w:'narrator',t:'Kết quả xét nghiệm phù hợp.'}]}]}]};
 let raw=null;const storage={getItem:key=>key===SAVE_NAMESPACE?raw:null,setItem:(key,value)=>{if(key===SAVE_NAMESPACE)raw=value}};const store=createGameStore(storage);const service=createGameplay(full,store);
 const first=service.completeTopic('mai','maiTea');assert.equal(first.status,'ready');assert.equal(store.getState().transcripts.mai.filter(x=>x.w==='suspect').length,0);assert.equal(store.getState().chatQueues.mai.length,3);
 assert.equal(service.completeTopic('mai','maiTea').status,'already-complete');assert.equal(store.getState().transcripts.mai.filter(x=>x.w==='you').length,1);
 const restored=createGameStore(storage);assert.equal(restored.getState().transcripts.mai.filter(x=>x.w==='suspect').length,0);assert.equal(restored.getState().chatQueues.mai.length,3);
 const next=createGameplay(full,restored);assert.equal(next.advanceChat('mai'),true);assert.equal(restored.getState().transcripts.mai.filter(x=>x.w==='suspect').length,1);assert.equal(restored.getState().chatQueues.mai.length,2);
 assert.equal(next.advanceChat('mai'),true);assert.equal(restored.getState().chatQueues.mai.length,1);assert.equal(next.advanceChat('mai'),true);assert.equal(restored.getState().transcripts.mai.at(-1).w,'narrator');assert.equal(restored.getState().chatQueues.mai.length,0);assert.equal(next.advanceChat('mai'),false);
});
