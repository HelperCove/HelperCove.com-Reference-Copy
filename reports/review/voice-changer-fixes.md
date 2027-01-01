# Voice Changer — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

Only `src/voice-changer.html` was edited. Checked with a temp Node script (mock DOM, mock getUserMedia/MediaRecorder/FileReader/AudioContext, the page's own Zone 3 + Zone 4 code). Output pasted below.

- S2-1 (High) Fixed: `state.recordSession` + `state.micPending`; new `discardRecording()` (1626) called by Clear (`clearAll` 1886) and `pagehide`; `startRecording` (1645) takes a session number before `getUserMedia` and stops the stream if the session changed or a recording already runs. Record is disabled while permission is pending; Clear stays enabled then.
  - `A getUserMedia calls after double click: 1 | recordBtn disabled: true`
  - `A after Clear then grant: tracksStopped 1 | recorders 0 | recordBtn disabled false | stop disabled true` (late grant stopped, no MediaRecorder made)
- S2-2 (Med) Fixed: `discardRecording()` detaches `onstop`/`ondataavailable`/`onerror` and stops the recorder; `rec.onstop` (1688) also returns early (stopping its stream) when its session is stale. Normal Stop still loads the clip.
  - `B after Clear + late onstop: inputInfo="No audio loaded yet." | status=Cleared. | tracksStopped 2 | recordBtn disabled false`
  - `B2 normal Stop: inputInfo=Microphone recording · 0:01.0 · 44100 Hz | status=Audio ready.`
- S2-3 (Low) Accepted: build report tag table is the builder's file and is not editable in this step. It lists tags only (every tag line matches the code) and gives Zone 3/4 as 312-1065 / 1066-1976; the real markers are ZONE 3 END (1040) and ZONE 4 START (1041), and the file has 43 `[SEC:` anchors. Report owner should correct it.
- L3-1 (Med) Fixed: `acceptInputAudio` (1545) calls `cancelJob()` when a job is running, so a new file or recording no longer gets a result made from the old audio.
  - `C after new file mid-process: download hidden: true | outputInfo=No result yet. | status=Audio ready. | processBtn disabled: false`
- L3-2 (Low) Accepted: same as S2-3 (report zone boundary), not a source defect.
- L3-3 (Low) Accepted: a file loaded while recording is replaced by the recording on Stop; Process is disabled during recording, nothing is sent or stored, and the behaviour is consistent (last input wins).

Not run: real browser, real microphone, real decode/playback, download click, themes, 320/768/1280 px, contrast. These stay for Step 5 QA.
