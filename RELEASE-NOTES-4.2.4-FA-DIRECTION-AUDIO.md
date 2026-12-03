# NOORÉVA 4.2.4 — Persian left/right voice correction

## Fixed
- Corrected the Persian voice asset contents for the horizontal movement prompts.
- `turn-left.mp3` now contains the recording intended for the user's left turn.
- `turn-right.mp3` now contains the recording intended for the user's right turn.
- Kept the scan-stage mapping explicit: `turn-left` plays `turn-left.mp3`; `turn-right` plays `turn-right.mp3`.
- No scan timing, camera pose thresholds, arrow geometry, or other guidance audio was changed in this patch.

## Verification
- Both MP3 files were decoded with FFmpeg after replacement.
- Automated regression tests verify the stage-to-file mapping and the corrected asset fingerprints.
