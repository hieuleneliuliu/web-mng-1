export interface EvidenceItem { icon?:string; name:string; category:string; desc:string; significance:string }
export interface CaseScene { id:string; x:number; y:number; label:string; title:string; body:string[]; finding:string; evidence?:string[] }
export interface TranscriptEntry { w:'heading'|'you'|'suspect'|'narrator'; t:string; present?:boolean }
export interface InterviewTopic { id:string; label:string; responses:TranscriptEntry[]; present?:boolean; flag?:string; requiresEvidence?:string; lockedHint?:string; grantsEvidence?:string }
export interface CaseSuspect { id:string; name:string; role:string; summary:string; color:string; initials:string; topics:InterviewTopic[] }
export interface BoardConnection { id:string; a:string; b:string; label:string; insight:string }
export interface VerdictChoice { id:string; name:string; desc:string }
export interface AccusationData { killers:VerdictChoice[]; methods:VerdictChoice[]; motives:VerdictChoice[]; correct:{killer:string;method:string;motive:string}; feedback:{killerWrong:string;methodWrong:string;motiveWrong:string} }
export interface DeductionOption { text:string; correct?:boolean; wrong?:string; explain?:string }
export interface DeductionItem { id:string; title:string; intro:string; evidenceRefs:string[]; options:DeductionOption[] }
export interface TimelineItem { time:string; text:string; requiresEvidence?:string; flag?:string }
export interface CaseReveal { title:string; introduction:string; reconstruction:[string,string][]; innocent:[string,string][]; outcome:string }
export interface GameData {
  evidence:Record<string,EvidenceItem>; scenes:CaseScene[]; suspects:CaseSuspect[];
  boardConnections:BoardConnection[]; deductions:DeductionItem[]; accusation:AccusationData;
  timeline:TimelineItem[]; confession:string[]; reveal:CaseReveal;
}
