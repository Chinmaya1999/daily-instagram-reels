# Daily DevOps Reels

One 3D animated DevOps or cloud episode a day, with English voice, synced subtitles and original music.

- `topics.md`: every episode, in order
- `schedule.md`: the date and time of every episode
- `queue.json`: what is ready and what is posted
- `episodes/<NNN-slug>/`: narration, 3D scenes and caption of each episode
- `studio/`: the 3D studio, voice, music, checks and posting
- `DAILY.md`: the steps for building an episode

Make a video: `studio/build.sh episodes/018-reverse-proxy` writes `out/reel.mp4`.

The voice is Kokoro (Apache 2.0). This repository is public: no token or password belongs in it.
