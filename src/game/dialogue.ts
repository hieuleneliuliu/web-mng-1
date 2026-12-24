import type { GameState } from './state';
import { isTopicLocked } from './rules.ts';
export interface DialogueTopic { id: string; label: string; present?: boolean; flag?: string; requiresEvidence?: string; lockedHint?: string; responses: unknown[]; grantsEvidence?: string }
export interface TopicAttempt { status: 'already-complete' | 'locked' | 'ready'; transcript: unknown[]; flag?: string; evidenceId?: string; confrontation: boolean; lockedHint?: string }
/** Chuẩn bị kết quả thẩm vấn/đối chất mà không tạo hiệu ứng DOM, âm thanh hay lưu trữ. */
export function resolveTopicAttempt(state: GameState, topic: DialogueTopic): TopicAttempt {
  const confrontation = !!topic.present;
  if (state.topicsDone[topic.id]) return { status:'already-complete', transcript:[], confrontation };
  if (isTopicLocked(topic, state.evidence)) return { status:'locked', transcript:[], confrontation, lockedHint:topic.lockedHint };
  return {
    status:'ready',
    transcript:[{w:'heading',t:topic.label,present:confrontation}, ...topic.responses],
    flag:topic.flag,
    evidenceId:topic.grantsEvidence,
    confrontation,
  };
}
