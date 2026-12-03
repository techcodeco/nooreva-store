# Persian horizontal direction voice map

The scan step names and asset filenames are intentionally semantic and must remain aligned:

| Scan step | Asset | Spoken direction |
|---|---|---|
| `turn-left` | `/audio/face-finder/fa/turn-left.mp3` | Turn toward the user's left shoulder |
| `turn-right` | `/audio/face-finder/fa/turn-right.mp3` | Turn toward the user's right shoulder |

The recording payloads in the user-provided voice pack were reversed. Version 4.2.4 swaps the two audio payloads so each filename now contains its matching spoken instruction. Do not reverse `STEP_AUDIO_CLIPS` to compensate; the code mapping is already correct.
