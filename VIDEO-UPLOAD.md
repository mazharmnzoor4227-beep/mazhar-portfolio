# Demo videos — how to add

1. Compress the recording (keeps it small, plays everywhere):
   ffmpeg -i input.mp4 -vf scale=720:-2 -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 96k -movflags +faststart <slug>.mp4
2. Put the file in `public/videos/` named exactly like the project slug:
   koda.mp4, clawora-beauty.mp4, axion-next.mp4, the-mens-fashion.mp4,
   whitening-plus.mp4, dimens-fashion.mp4, joyride.mp4, dukaan.mp4, qarify.mp4
3. Rebuild + deploy. The project detail page (/projects/<slug>) plays it
   automatically — no code change needed.
