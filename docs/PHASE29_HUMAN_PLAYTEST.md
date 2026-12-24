# Phase 29 — Human Playtest & Difficulty Validation

**Status: PENDING HUMAN PLAYTEST · NOT READY FOR RELEASE.**

No real-player sessions or consented playtest exports were supplied in this repository/session. Repository search found no `*playtest*.json` export. Therefore the verified human-playtest count is **0 available / 0 validated**. There are no duration, completion, difficulty, abandonment, or satisfaction results to calculate. No player data has been invented or simulated. Automated tests and QA browser fixtures in other phases are not human playtests.

The sandbox cannot recruit participants or conduct an unaided human session. This report prepares the study and checks the instrumentation; it does not claim that the study was run.

## 1. System status and source audit

Reviewed `docs/PLAYTEST.md`, `docs/QA_PHASE8.md`, `docs/QA_PHASE9_1.md`, `docs/FINAL_AUDIT.md`, `docs/RELEASE_CANDIDATE.md`, `docs/PHASE28_FULL_GAMEPLAY_QA.md`, `docs/PHASE28_1_RESPONSIVE_FIX.md`, plus `src/game/playtest.ts`, `src/game/playtestStorage.ts`, `src/game/gameplay.ts`, `src/game/state.ts`, `src/components/LandingPage.tsx`, `src/components/HeaderControls.tsx`, `src/components/UtilityCenter.tsx`, `src/services/playtestExport.ts`, and relevant automated tests.

| Requirement | Finding |
|---|---|
| Consent default | Off when there is no valid active record/session consent. Landing checkbox is not checked by default; event writer returns before appending without valid consent. |
| Explicit opt-in | Participant chooses the optional checkbox, enters an organizer-issued code, and starts/continues. Recording begins only after this explicit opt-in and valid code. |
| Participant code | UI accepts organizer-supplied `P01`, `P02`, …; storage normalizes uppercase and validates `P` followed by at least two digits. Do not reuse codes across participants. Codes are pseudonyms, not a guarantee of anonymity if separately linked. |
| Storage separation | Gameplay key remains `tach-tra-cuoi-cung-v1`; playtest envelope uses `tach-tra-playtest-v1`; active session consent uses `tach-tra-playtest-consent-v1`. Gameplay serializer omits `log`. Legacy migration/backup/archive behavior is covered in Phase 9.1 tests. |
| Decline / stop | Declining leaves logging off and still permits play. Opt-out through the landing checkbox or Utility Center confirmation disables session consent and clears events of the current consent record; gameplay progress uses a separate key and is not reset by opt-out. If event deletion cannot be verified, the UI warns and consent is disabled to stop future writes. |
| Export | Export is user-triggered and returns null without active consent. JSON is generated locally via Blob/download; source contains no upload call. Export includes a participant code, timestamps, gameplay progress, stage/event data and error counts. It does not define fields for real name/email/Discord. Event details are game-controlled labels/IDs and selected answer IDs, not free-form user input. Avoid publishing raw exports; timestamped event sequences may still be linkable. |
| Timing | Exported elapsed/stage durations are wall time and can include idle time or hidden tabs. `activeTimeSeconds` is explicitly `null`; do not infer active play. No gameplay countdown or enforced time limit found. Tutorial and landing explicitly say there is no time limit. |
| Restart/recovery | Automated tests cover save/migration/backup behavior, consent isolation, export and opt-out. This phase did not modify save code or run destructive operations against any existing browser profile. |
| Privacy scope | No network telemetry/upload path found in the reviewed exporter; download is local. This is a source audit, not a packet capture. Do not collect real names, contacts, account handles, or device identifiers in the observer form. |

**Historical report note:** `docs/FINAL_AUDIT.md` and older release-candidate sections retain the original Phase 9-era findings as historical text; later Phase 9.1 and Phase 28/28.1 reports document the storage separation and browser QA subsequently performed. This phase did not rewrite those older audit records.

Automated regression coverage includes consent-off default, no-consent event suppression, P01 consent, separate storage and reload, opt-out clearing current record events, export consent gate and `activeTimeSeconds: null`. No new bug was established, so no source or gameplay change was made.

## 2. Participant and session plan

- Recruit **5–8 first-time players**; five valid sessions is the minimum for the planned descriptive summary. A participant must not know this case, its solution, or prior design/reveal materials.
- Each participant starts from a verified blank gameplay save in a separate browser profile/device or a specifically isolated test profile. Do not clear all browser storage; do not expose another participant's save or playtest record.
- Use a new, unique, organizer-issued code per person: P01 through P08 as needed. Keep any code-to-person contact mapping (if one is required for scheduling) outside game exports and separate from analysis; preferably do not retain a mapping.
- The player may read the Game Guide or explore independently. Let them choose naturally; record whether they chose the guide, but do not recommend it.
- Explain voluntary participation and data collection before asking consent. The player may decline recording and still play. If they decline all research notes, do not collect an observer record for them. They may stop at any time without penalty.
- Do not coach, point to hotspots, name evidence, explain a topic, suggest a board pair, clarify deductions, or mention elapsed time during play. Do not ask them to think aloud unless they volunteer; do not respond to guesses or reasoning.
- Observe quietly. Record only behavior and neutral notes relevant to usability: what they tried, where they paused/returned, visible confusion, and any unsolicited request for help. Do not record audio/video, personal identifiers, or screen content outside the game without separate explicit consent.
- Never display a countdown or hurry the player. A neutral observer may keep a private wall-clock start/end record; do not tell the player the target duration.
- At the end, invite the player to opt out/stop logging before export. Export only if they consent and request it. Do not transfer files through unapproved channels; store anonymized files with restricted access and a deletion date communicated in advance.

### Suggested invitation and consent script

“Chúng tôi muốn quan sát cách người mới sử dụng một trò chơi điều tra. Bạn có thể đọc hướng dẫn hoặc tự khám phá; chúng tôi sẽ không hướng dẫn cách giải. Việc tham gia và ghi nhận là tự nguyện. Bạn có thể từ chối ghi log hoặc dừng bất cứ lúc nào mà không cần giải thích. Nếu đồng ý ghi log, trò chơi lưu cục bộ một mã do người tổ chức cấp, thời điểm và các thao tác/game progress; không yêu cầu tên, email hay tài khoản, và không tự gửi dữ liệu lên mạng. Bạn có thể tắt ghi nhận; việc tắt xóa các event của record đang consent và không xóa save gameplay. Bạn có muốn tham gia? Bạn có đồng ý bật ghi nhận playtest không?”

Ask separately: (1) permission to participate/observe and (2) permission to enable local playtest logging. A “no” to logging must not prevent play. Only proceed with observation notes if that is also consented. The UI text in the game is the authoritative product consent notice; do not paraphrase away its details.

## 3. Organizer setup checklist

1. Prepare the same release candidate and a blank, isolated browser profile for each participant. Verify the landing shows a new case and no prior progress. Do not test using a participant's personal browser/profile.
2. Record only a coarse device class and viewport width (for example, phone/390px); do not store browser fingerprint or device serial. Record build/version and date.
3. Read the consent script; capture opt-in separately. If logging is declined, leave the checkbox off. If enabled, enter the next assigned P-code and verify it before beginning.
4. Start an external observer clock at the same agreed point for every session (recommended: when the participant begins reading the case briefing). Record end at correct ending or when participant stops. Note that export's `startedAt` begins at gameplay start, so briefing time is not necessarily included; do not mix observer total with export elapsed without labeling both.
5. Observe without hints. Mark requests for help, extended stalls, backtracking, repeated clicks, confusion, and abandonment neutrally. Record the stage/context, not an interpretation as fact.
6. If the player stops, record stage and their stated reason only if they agree; keep `completed=no`. Do not pressure them to continue or finish.
7. After play, ask the neutral questionnaire below. If consent remains active and the participant requests it, export JSON via the in-game control. Check code/consent and save it in the restricted study location; never add it to Git.
8. For the next participant use a new profile/save. Do not reuse P-code. Confirm that prior game save and prior opt-in events are not visible in the next profile.

## 4. Observer worksheet (blank; no participant records entered)

Use one copy per consented session; do not put names or contact details here.

| Field | Record |
|---|---|
| Participant code | |
| Build/version and date | |
| Device class / viewport | |
| Guide chosen before start? (yes/no/unknown) | |
| Logging consent? (yes/no) | |
| Observer briefing start / end (wall clock) | |
| Game `startedAt` / `completedAt` from export, if available | |
| Completed or stopped | |
| Last stage reached | |
| Help requested? When/context; no hints from observer | |
| Long pause / apparent stuck point (stage + neutral behavior) | |
| Repeated navigation/backtracking | |
| Hotspots/evidence confusion described or observed | |
| Interrogation topic/search/confrontation friction | |
| Board pairing or manipulation friction | |
| Deduction retries (from export, if consented) | |
| Wrong accusation attempts (from export, if consented) | |
| Player's own description of what happened | |
| Consent to retain this worksheet | |

## 5. Neutral post-play questionnaire

Ask open questions first; do not correct or reveal the solution during the interview.

1. “Bạn nghĩ chuyện gì đã xảy ra? Những chi tiết nào khiến bạn nghĩ vậy?”
2. “Phần nào dễ hiểu nhất? Phần nào khó hiểu hoặc bạn phải đọc lại?”
3. “Có lúc nào bạn không biết nên làm gì tiếp theo không? Bạn đang ở đâu và đã thử gì?”
4. “Có vật chứng nào khó tìm, khó mở lại hoặc khó hiểu ý nghĩa không?”
5. “Việc chọn nghi phạm/tìm câu hỏi/đưa vật chứng đối chất có dễ hiểu không? Có thao tác nào bạn mong đợi nhưng không tìm thấy?”
6. “Trên Evidence Board, có cặp nào bạn nhận ra ngay? Cặp nào khó nhận ra? Điều gì giúp hoặc cản trở bạn?”
7. “Bốn câu suy luận khiến bạn cảm thấy phải suy nghĩ, hay bạn có thể đoán mà không cần đối chiếu? Vì sao?”
8. “Độ khó tổng thể thế nào từ 1 (quá dễ) đến 5 (quá khó)? Mức thỏa mãn khi giải án từ 1 (không thỏa mãn) đến 5 (rất thỏa mãn)? Bạn có thể giải thích lựa chọn?”
9. “Có đoạn nào lặp, dài, gây mất tập trung hoặc khiến bạn muốn dừng không?”
10. “Bạn có muốn chia sẻ điều gì khác về trải nghiệm?”

Do not ask for their real name, email, Discord handle, age, exact location, or unrelated personal information. If an answer accidentally includes personal information, redact it from the retained notes unless retention is specifically necessary and separately consented.

## 6. Data validity and analysis plan (pre-registered before sessions)

### Include/exclude

- Include in the study count only a first-time player with a blank save, valid unique P-code, explicit consent to logging and/or observer notes, and a session actually started.
- Keep started-but-abandoned sessions in the denominator for completion/abandonment summaries; record their last stage. Do not silently exclude them because they did not finish.
- Exclude automation, developer runs, repeated QA, invalid/duplicate codes, known-case players, sessions with nonblank saves, and records without valid consent from participant statistics. Record exclusions and reason without personal data.
- A session with no reliable start/end cannot contribute to completion-time statistics. It may contribute to qualitative findings only if separately consented and clearly labeled.

### Metrics, computed only from valid observations

- **Total duration:** observer wall-clock briefing start to correct ending/stop; report separately from game export `elapsedSeconds` (game start to export/end). State missing values and possible idle/tab time.
- **Stage duration:** use export `stageElapsedSeconds` as wall elapsed, cross-check against observer notes. It may include idle/hidden-tab time; briefing may not be part of a stage. Do not sum overlapping evidence-inspection time into stage totals.
- **Progress:** collected scenes/evidence, completed topics, valid board links, deduction attempts/wrong answers, wrong accusations, completion, last stage and abandonment point. Export provides counts/IDs and event stream only for opted-in sessions.
- **Reasoning vs guessing:** compare the player's unaided post-play reconstruction and cited evidence to their choices/retries. Treat observer interpretation as a hypothesis; label direct player quotes/behavior separately. A correct answer alone does not prove evidence-based reasoning.
- **Subjective response:** code repeated confusion/difficulty/satisfaction themes from interview notes; report n and a short anonymous summary, not invented quotes or identifiers.

Do not compute median, mean, min/max, completion rate, or make a claim about 12–18 minutes until at least five eligible sessions have usable timing data. Report exact n for each metric, including missing/abandoned sessions. With fewer than five, present only clearly labeled observations; no claim that the target is met. For n≥5, show median and range (min–max) for total elapsed time, number completed/started, completion fraction, and stage medians with their sample counts. Do not claim statistical significance from this small convenience sample.

### Difficulty-validation evidence threshold

Do not rebalance based on one participant. Before suggesting a change, require a reproducible UI/gameplay defect or a repeated friction pattern from at least **3 independent new players** (or a clearly safety/accessibility blocking issue). For each candidate, cite participant count, stage, repeated observed behavior, relevant quotes paraphrased without identifying details, and whether the issue was interface discoverability, content comprehension, or reasoning difficulty. Prefer clarifying existing presentation; do not reveal the culprit, remove a deduction, alter canon, or add time-wasting steps. Any accepted change requires a regression against the existing canon/data constraints and a new test.

## 7. Current results — no fabricated measurements

| Result | Verified available data |
|---|---:|
| Real human sessions supplied in this repository/session | **0** |
| Valid consented first-time players | **0** |
| Completed / started / abandoned | **Not measurable** |
| Total-time median or range | **Not measurable** |
| Stage-time summaries | **Not measurable** |
| Evidence/topic/link use by humans | **Not measurable** |
| Deduction/final wrong-attempt rates | **Not measurable** |
| Repeated confusion themes | **None established** |
| Difficulty-balance recommendation supported by human evidence | **None** |
| 12–18 minute target / median near 15 | **Not verified** |

This is a count of evidence available to this repository audit, not a claim about sessions that may exist elsewhere. No playtest export file was found in the repository. No human participant was contacted or run by the sandbox agent. No test fixture is counted as player data.

## 8. Final validation and release decision

- `npm run build` — passed (Vite production build, 78 modules transformed).
- `npm test` — passed (30 domain/QA tests + 1 React store test; 31 total).
- `npx tsc --noEmit` — passed.
- `git diff --check` — passed.

**Conclusion: NOT READY FOR RELEASE — PENDING HUMAN PLAYTEST.** Playtest consent/export instrumentation and protocol are present, and automated tests cover key storage and privacy properties. But without at least five real first-time sessions, difficulty, completion, abandonment causes, and the 12–18 minute target remain unverified. Do not rebalance canon or claim the target is achieved based on code, browser QA, or synthetic fixtures.
