import { projects } from "../data/projects";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const reviewData = [];

for (const p of projects) {
  for (const img of p.gallery) {
    reviewData.push({
      src: img.src,
      type: "image",
      project: p.title,
      suggestedCategories: [],
      confidence: "manuel-inceleme",
      reason: "Görsel analizi yapay zeka tarafından gerçekleştirilemediği için insan onayı gerekiyor."
    });
  }

  if (p.videos) {
    for (const vid of p.videos) {
      const videoFullPath = path.join(process.cwd(), "public", vid.src);
      
      // Get duration
      let durationStr = "10";
      try {
        const probeCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoFullPath}"`;
        durationStr = execSync(probeCmd, { encoding: "utf8" }).trim();
      } catch (e) {
        console.error("FFprobe error", e);
      }
      
      const duration = parseFloat(durationStr) || 10;
      const fractions = [0.1, 0.25, 0.5, 0.75, 0.9];
      const videoName = path.basename(vid.src, path.extname(vid.src));
      const frames = [];

      for (let i = 0; i < fractions.length; i++) {
        const time = (duration * fractions[i]).toFixed(2);
        const frameName = `${videoName}-frame-${i + 1}.jpg`;
        const framePath = path.join(process.cwd(), "review-output", "media-category-review", "video-frames", frameName);
        
        try {
          execSync(`ffmpeg -y -ss ${time} -i "${videoFullPath}" -vframes 1 -q:v 2 "${framePath}" 2>/dev/null`);
          frames.push(`/review-output/media-category-review/video-frames/${frameName}`);
        } catch (e) {
          console.error("FFmpeg error", e);
        }
      }

      reviewData.push({
        src: vid.src,
        type: "video",
        frames: frames,
        project: p.title,
        suggestedCategories: [],
        confidence: "manuel-inceleme",
        reason: "Videonun FFmpeg kareleri çıkarıldı ancak yapay zeka analiz edemediği için manuel doğrulama bekleniyor."
      });
    }
  }
}

const outPath = path.join(process.cwd(), "review-output", "media-category-review", "review-data.json");
fs.writeFileSync(outPath, JSON.stringify(reviewData, null, 2));
console.log(`Generated review data for ${reviewData.length} media items.`);
