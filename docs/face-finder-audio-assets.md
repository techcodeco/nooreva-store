# NOORÉVA Face Finder — Persian voice assets

The Persian Smart Finder uses eight bundled MP3 prompts under `public/audio/face-finder/fa/`. They are generated locally with the Persian voice shipped by eSpeak and are played as static assets; visitors do not need a Persian system voice or a live TTS service.

| File | Purpose |
| --- | --- |
| `front.mp3` | Face the camera and hold still; also used for the final recenter step |
| `turn-left.mp3` | Turn toward the user's left shoulder |
| `turn-right.mp3` | Turn toward the user's right shoulder |
| `look-up.mp3` | Raise the chin slightly |
| `look-down.mp3` | Lower the chin slightly |
| `position-face.mp3` | Put the full face inside the frame and center it; used for find/center/face-camera/level-head warnings |
| `move-closer.mp3` | Move closer to the camera |
| `move-back.mp3` | Move farther from the camera |

Audio format: MP3, mono, 22.05 kHz, 64 kbit/s. The browser only downloads these small clips on the face-finder route. English guidance continues to use the browser's English speech synthesis.

The Persian voice is a local synthetic voice (not a human recording). Playback is independent of whether the visitor has a Persian voice installed in their operating system.
