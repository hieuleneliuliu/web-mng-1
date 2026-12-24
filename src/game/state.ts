import { appendActivePlaytestEvent, migrateLegacyPlaytestLog, restorePlaytestEventsIntoState } from './playtestStorage.ts';

export interface GameState {
  started: boolean; startedAt: number | null; endedAt: number | null; view: string; landingBoot: boolean; selectedScene: string | null; currentSuspect: string;
  sceneFound: Record<string, boolean>; evidence: Record<string, boolean>; evidenceSeen: Record<string, boolean>; topicsDone: Record<string, boolean>;
  flags: Record<string, boolean>; transcripts: Record<string, unknown[]>; chatQueues: Record<string, unknown[]>; deductionSolved: string[]; boardLinks: string[];
  accuseSel: Record<string, string>; accuseFeedback: string[]; stats: { deductionWrong: number; finalWrong: number; lockedClicks: number; boardWrong: number };
  deductionSelection: number | null; deductionFeedback: { type: string; html: string } | null; justSolvedDeduction: string | null; activeEvidenceId: string | null;
  log: unknown[]; [key: string]: unknown;
}
export type GameAction =
  | { type: 'game/start'; startedAt: number }
  | { type: 'view/set'; view: string }
  | { type: 'scene/examine'; sceneId: string; evidenceIds: string[] }
  | { type: 'evidence/grant'; evidenceId: string }
  | { type: 'evidence/seen'; evidenceId: string }
  | { type: 'evidence/open'; evidenceId: string }
  | { type: 'evidence/close' }
  | { type: 'topic/complete'; topicId: string; flag?: string }
  | { type: 'topic/locked' }
  | { type: 'suspect/select'; suspectId: string }
  | { type: 'transcript/append'; suspectId: string; entries: unknown[] }
  | { type: 'chat/queue'; suspectId: string; entries: unknown[] }
  | { type: 'chat/advance'; suspectId: string }
  | { type: 'event/log'; entry: { atSecond: number; wallTime: string; type: string; detail: string } }
  | { type: 'event/clear' }
  | { type: 'deduction/select'; index: number }
  | { type: 'deduction/feedback'; feedback: { type: string; html: string } | null }
  | { type: 'deduction/advance' }
  | { type: 'board/link'; linkId: string }
  | { type: 'board/reject' }
  | { type: 'board/unlink'; linkId: string }
  | { type: 'deduction/answer'; deductionId: string; correct: boolean }
  | { type: 'accusation/select'; group: string; value: string }
  | { type: 'accusation/feedback'; feedback: string[] }
  | { type: 'accusation/wrong' }
  | { type: 'accusation/finish'; endedAt: number };

export const SAVE_NAMESPACE = 'tach-tra-cuoi-cung-v1';
export function initialGameState(): GameState {
  return { started:false, startedAt:null, endedAt:null, view:'intro', landingBoot:true, selectedScene:null, currentSuspect:'mai', sceneFound:{}, evidence:{}, evidenceSeen:{}, topicsDone:{}, flags:{}, transcripts:{}, chatQueues:{}, deductionSolved:[], boardLinks:[], accuseSel:{}, accuseFeedback:[], stats:{deductionWrong:0,finalWrong:0,lockedClicks:0,boardWrong:0}, deductionSelection:null, deductionFeedback:null, justSolvedDeduction:null, activeEvidenceId:null, log:[] };
}

/** Hợp nhất save cũ với mặc định sâu, không bỏ các trường mở rộng hiện có. */
export function normalizeGameState(value: unknown): GameState {
  const defaults = initialGameState();
  if (!value || typeof value !== 'object' || Array.isArray(value)) return defaults;
  const old = value as Record<string, unknown>;
  const map = (candidate: unknown, fallback: Record<string, boolean>) => candidate && typeof candidate === 'object' && !Array.isArray(candidate) ? { ...fallback, ...candidate as Record<string, boolean> } : fallback;
  const list = (candidate: unknown, fallback: unknown[] = []) => Array.isArray(candidate) ? candidate : fallback;
  const stats = old.stats && typeof old.stats === 'object' ? old.stats as Record<string, unknown> : {};
  return {
    ...defaults, ...old,
    started: typeof old.started === 'boolean' ? old.started : defaults.started,
    startedAt: typeof old.startedAt === 'number' ? old.startedAt : null,
    endedAt: typeof old.endedAt === 'number' ? old.endedAt : null,
    view: typeof old.view === 'string' ? old.view : defaults.view,
    landingBoot: old.started !== true,
    selectedScene: typeof old.selectedScene === 'string' ? old.selectedScene : null,
    currentSuspect: typeof old.currentSuspect === 'string' ? old.currentSuspect : defaults.currentSuspect,
    sceneFound: map(old.sceneFound, {}), evidence: map(old.evidence, {}), evidenceSeen: map(old.evidenceSeen, {}),
    topicsDone: map(old.topicsDone, {}), flags: map(old.flags, {}), transcripts: old.transcripts && typeof old.transcripts === 'object' ? old.transcripts as Record<string, unknown[]> : {}, chatQueues: old.chatQueues && typeof old.chatQueues==='object'&&!Array.isArray(old.chatQueues)?old.chatQueues as Record<string,unknown[]>:{}, 
    deductionSolved: list(old.deductionSolved) as string[], boardLinks: list(old.boardLinks) as string[], accuseSel: old.accuseSel && typeof old.accuseSel === 'object' ? old.accuseSel as Record<string, string> : {},
    accuseFeedback: list(old.accuseFeedback) as string[], log: list(old.log),
    deductionSelection: typeof old.deductionSelection === 'number' ? old.deductionSelection : null,
    deductionFeedback: old.deductionFeedback && typeof old.deductionFeedback === 'object' ? old.deductionFeedback as { type: string; html: string } : null,
    justSolvedDeduction: typeof old.justSolvedDeduction === 'string' ? old.justSolvedDeduction : null,
    activeEvidenceId: typeof old.activeEvidenceId === 'string' ? old.activeEvidenceId : null,
    stats: { deductionWrong: finite(stats.deductionWrong), finalWrong: finite(stats.finalWrong), lockedClicks: finite(stats.lockedClicks), boardWrong: finite(stats.boardWrong) },
  } as GameState;
}
function finite(value: unknown): number { return typeof value === 'number' && Number.isFinite(value) ? value : 0; }

/** Bộ giảm trạng thái thuần cho các nhóm gameplay đã chuyển trong giai đoạn này. */
export function gameReducer(rawState: GameState, action: GameAction): GameState {
  const state = rawState;
  switch (action.type) {
    case 'game/start': return state.started ? { ...state, landingBoot: false } : { ...state, started: true, startedAt: action.startedAt, landingBoot: false };
    case 'view/set': return { ...state, view: action.view, landingBoot: false };
    case 'scene/examine': {
      const evidence = { ...state.evidence };
      for (const id of action.evidenceIds) evidence[id] = true;
      return { ...state, selectedScene: action.sceneId, sceneFound: { ...state.sceneFound, [action.sceneId]: true }, evidence };
    }
    case 'evidence/grant': return state.evidence[action.evidenceId] ? state : { ...state, evidence: { ...state.evidence, [action.evidenceId]: true } };
    case 'evidence/seen': return state.evidenceSeen[action.evidenceId] ? state : { ...state, evidenceSeen: { ...state.evidenceSeen, [action.evidenceId]: true } };
    case 'evidence/open': return { ...state, activeEvidenceId: action.evidenceId };
    case 'evidence/close': return state.activeEvidenceId ? { ...state, activeEvidenceId: null } : state;
    case 'topic/complete': return { ...state, topicsDone: { ...state.topicsDone, [action.topicId]: true }, flags: action.flag ? { ...state.flags, [action.flag]: true } : state.flags };
    case 'topic/locked': return { ...state, stats: { ...state.stats, lockedClicks: state.stats.lockedClicks + 1 } };
    case 'suspect/select': return { ...state, currentSuspect: action.suspectId };
    case 'transcript/append': return { ...state, transcripts: { ...state.transcripts, [action.suspectId]: [...(state.transcripts[action.suspectId] ?? []), ...action.entries] } };
    case 'chat/queue': return { ...state, chatQueues:{...state.chatQueues,[action.suspectId]:action.entries} };
    case 'chat/advance': { const queue=state.chatQueues[action.suspectId]??[];if(!queue.length)return state;return {...state,transcripts:{...state.transcripts,[action.suspectId]:[...(state.transcripts[action.suspectId]??[]),queue[0]]},chatQueues:{...state.chatQueues,[action.suspectId]:queue.slice(1)}}; }
    case 'event/log': return { ...state, log: [...state.log, action.entry] };
    case 'event/clear': return state.log.length ? { ...state, log: [] } : state;
    case 'deduction/select': return { ...state, deductionSelection: action.index, deductionFeedback: null };
    case 'deduction/feedback': return { ...state, deductionFeedback: action.feedback };
    case 'deduction/advance': return { ...state, deductionSelection: null, deductionFeedback: null, justSolvedDeduction: null };
    case 'board/link': return state.boardLinks.includes(action.linkId) ? state : { ...state, boardLinks: [...state.boardLinks, action.linkId] };
    case 'board/reject': return { ...state, stats: { ...state.stats, boardWrong: state.stats.boardWrong + 1 } };
    case 'board/unlink': return { ...state, boardLinks: state.boardLinks.filter(id => id !== action.linkId) };
    case 'deduction/answer': return action.correct
      ? { ...state, deductionSolved: state.deductionSolved.includes(action.deductionId) ? state.deductionSolved : [...state.deductionSolved, action.deductionId], justSolvedDeduction: action.deductionId, deductionFeedback: null }
      : { ...state, stats: { ...state.stats, deductionWrong: state.stats.deductionWrong + 1 } };
    case 'accusation/select': return { ...state, accuseSel: { ...state.accuseSel, [action.group]: action.value }, accuseFeedback: [] };
    case 'accusation/feedback': return { ...state, accuseFeedback: [...action.feedback] };
    case 'accusation/wrong': return { ...state, stats: { ...state.stats, finalWrong: state.stats.finalWrong + 1 } };
    case 'accusation/finish': return { ...state, endedAt: action.endedAt, accuseFeedback: [], view: 'ending' };
    default: return state;
  }
}

function isRecoverableSave(raw: string): boolean {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const old=value as Record<string,unknown>;
    if('saveVersion' in old&&(!Number.isInteger(old.saveVersion)||Number(old.saveVersion)<1||Number(old.saveVersion)>2))return false;
    for (const key of ['started']) if (key in old && typeof old[key] !== 'boolean') return false;
    for (const key of ['startedAt','endedAt']) if (key in old && old[key] !== null && typeof old[key] !== 'number') return false;
    for (const key of ['view','currentSuspect']) if (key in old && typeof old[key] !== 'string') return false;
    for (const key of ['sceneFound','evidence','evidenceSeen','topicsDone','flags','transcripts','accuseSel','stats']) if (key in old && (!old[key] || typeof old[key] !== 'object' || Array.isArray(old[key]))) return false;
    for (const key of ['sceneFound','evidence','evidenceSeen','topicsDone','flags']) if(key in old&&Object.values(old[key] as Record<string,unknown>).some(value=>typeof value!=='boolean'))return false;
    for (const key of ['deductionSolved','boardLinks','accuseFeedback','log']) if (key in old && !Array.isArray(old[key])) return false;
    for(const key of ['deductionSolved','boardLinks','accuseFeedback'])if(key in old&&(old[key] as unknown[]).some(value=>typeof value!=='string'))return false;
    if('deductionSelection' in old&&old.deductionSelection!==null&&(typeof old.deductionSelection!=='number'||!Number.isFinite(old.deductionSelection)))return false;
    if('stats' in old&&Object.values(old.stats as Record<string,unknown>).some(value=>typeof value!=='number'||!Number.isFinite(value)))return false;
    return true;
  } catch { return false; }
}

export function loadGameState(storage: Pick<Storage, 'getItem'>, key = SAVE_NAMESPACE, sessionStorage:Pick<Storage,'getItem'>|undefined=globalThis.sessionStorage): GameState {
  try { const raw = storage.getItem(key); const state=raw ? normalizeGameState(JSON.parse(raw)) : initialGameState();return restorePlaytestEventsIntoState({...state,log:[]},sessionStorage,storage as Pick<Storage,'getItem'>); } catch { return initialGameState(); }
}
export function saveGameState(storage: Pick<Storage, 'setItem'>, state: GameState, key = SAVE_NAMESPACE): void {
  const normalized = normalizeGameState(state);
  const { landingBoot: _sessionOnly, log: _playtestOnly, ...persisted } = normalized;
  storage.setItem(key, JSON.stringify({ ...persisted, saveVersion: 2 }));
}

export interface GameStore {
  getState(): GameState;
  subscribe(listener: () => void): () => void;
  dispatch(action: GameAction): GameState;
  persist(): void;
  isPersistenceBlocked(): boolean;
  getPersistenceError(): string | null;
  reset(): GameState;
}
export function createGameStore(storage: Pick<Storage, 'getItem' | 'setItem'>, key = SAVE_NAMESPACE, sessionStorage:Pick<Storage,'getItem'|'setItem'>|undefined=globalThis.sessionStorage): GameStore {
  let migrationError:string|null=null;
  try {
    const raw=storage.getItem(key);
    if(raw!==null){
      let value:any;try{value=JSON.parse(raw);}catch{value=null;}
      if(value&&typeof value==='object'&&!Array.isArray(value)&&Object.hasOwn(value,'log')){
        if(!isRecoverableSave(raw))migrationError='Save cũ không hợp lệ; không di chuyển log và không ghi đè dữ liệu.';
        else{const result=migrateLegacyPlaytestLog(storage,key);migrationError=result.error;}
      }
    }
  }catch{migrationError='Không thể kiểm tra/migrate save hiện có; dữ liệu nguồn được giữ nguyên.';}
  let state = loadGameState(storage, key, sessionStorage);
  // Nếu save có dữ liệu lỗi hoặc migration chưa được xác minh, mọi lần ghi tự động bị chặn.
  let persistenceBlocked = !!migrationError;
  try { const raw = storage.getItem(key); if (raw !== null) persistenceBlocked ||= !isRecoverableSave(raw); }
  catch { persistenceBlocked = true; }
  const listeners = new Set<() => void>();
  return {
    getState: () => state,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    dispatch(action) {
      const next = gameReducer(state, action);
      if (next !== state) {
        state = next;
        listeners.forEach(listener => listener());
        if(action.type==='event/log')try{appendActivePlaytestEvent(action.entry,sessionStorage,storage);}catch(error){migrationError=error instanceof Error?error.message:'Không lưu được nhật ký playtest.';}
        if (!persistenceBlocked) try { saveGameState(storage, state, key); } catch { migrationError='Không thể ghi save gameplay; dữ liệu phiên hiện tại vẫn còn trong bộ nhớ.'; }
      }
      return state;
    },
    isPersistenceBlocked() { return persistenceBlocked; },
    getPersistenceError() { return migrationError; },
    persist() { if (persistenceBlocked) return; try { saveGameState(storage, state, key); } catch { /* storage có thể bị chặn */ } },
    reset() { if(migrationError)return state;state = initialGameState(); persistenceBlocked = false; listeners.forEach(listener => listener()); this.persist(); return state; },
  };
}

let sharedStore: GameStore | null = null;
/** Một store duy nhất được chia sẻ giữa entry legacy chuyển tiếp và cây React. */
export function getGameStore(storage?: Pick<Storage, 'getItem' | 'setItem'>): GameStore {
  if (!sharedStore) {
    const browserStorage = storage ?? globalThis.localStorage;
    sharedStore = createGameStore(browserStorage);
  }
  return sharedStore;
}
