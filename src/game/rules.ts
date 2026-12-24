export interface BoardPairData { boardConnections: { id: string; a: string; b: string; insight: string }[]; evidence: Record<string, { name: string }> }
export interface AccusationRuleData { correct: Record<string, string>; feedback: Record<string, string> }
export interface DeductionRuleData { deductions: { id: string; options: { correct?: boolean; text?: string }[] }[] }
export const CORE_EVIDENCE = ['bodyReport','labTea','ledger','memo','cabinetLog','phoneLog','camera','glove','windowMark'];
export const CORE_SCENES = ['body','tea','ledger','cabinet','phone','cameraBox','trash','window'];

/** Trả về liên kết chuẩn nếu cặp vật chứng đã chọn nằm trong dữ liệu vụ án. */
export function resolveBoardPair(data: BoardPairData, left: string, right: string) {
  if (!left || !right || left === right) return null;
  return data.boardConnections.find(link => (link.a === left && link.b === right) || (link.a === right && link.b === left)) ?? null;
}
export function validateBoardLink(data: BoardPairData, linkId: string, collected: string[]) {
  const link = data.boardConnections.find(item => item.id === linkId);
  return !!link && collected.includes(link.a) && collected.includes(link.b);
}
export function isTopicLocked(topic: { requiresEvidence?: string }, evidence: Record<string, boolean>) {
  return !!topic.requiresEvidence && !evidence[topic.requiresEvidence];
}
export function checkDeductionAnswer(data: DeductionRuleData, deductionId: string, optionIndex: number) {
  const deduction = data.deductions.find(item => item.id === deductionId);
  return !!deduction?.options[optionIndex]?.correct;
}
export function evaluateAccusation(data: AccusationRuleData, selection: Record<string, string>) {
  const wrongs: string[] = [];
  for (const field of ['killer', 'method', 'motive']) {
    if (selection[field] && selection[field] !== data.correct[field]) wrongs.push(data.feedback[`${field}Wrong`]);
  }
  const complete = ['killer', 'method', 'motive'].every(field => !!selection[field]);
  return { complete, correct: complete && wrongs.length === 0, wrongs };
}

export interface DeductionGateState {
  sceneFound: Record<string, boolean>; evidence: Record<string, boolean>; flags: Record<string, boolean>;
}
export interface DeductionGateData {
  scenes: {id:string;label:string}[]; evidence:Record<string,{name:string}>;
}
/** Điều kiện mở suy luận; danh sách gốc được giữ nguyên theo Tách Trà. */
export function getDeductionGateMissing(state: DeductionGateState, data: DeductionGateData): string[] {
  const missing: string[] = [];
  for (const id of CORE_SCENES) if (!state.sceneFound[id]) {
    const scene=data.scenes.find(item=>item.id===id); missing.push(`Khám hiện trường: ${scene?.label ?? id}`);
  }
  for (const id of CORE_EVIDENCE) if (!state.evidence[id]) missing.push(`Thu thập vật chứng: ${data.evidence[id]?.name ?? id}`);
  if (!state.flags.maiTeaDone) missing.push('Thẩm vấn bà Mai về cách pha trà tối qua');
  if (!state.evidence.shiftLog) missing.push('Xin Linh bằng chứng ca trực bệnh viện');
  if (!state.evidence.cafeBill) missing.push('Xin Tuấn bằng chứng ngoại phạm ở quán café');
  if (!state.flags.tuanInvoiceDone) missing.push('Đối chất Tuấn bằng hai hóa đơn giả');
  if (!state.flags.baoMotiveAdmitted) missing.push('Đưa giấy kiểm kê đối chất với Bảo');
  if (!state.flags.baoReturned) missing.push('Đưa ảnh camera 20:24 đối chất với Bảo');
  return missing;
}
