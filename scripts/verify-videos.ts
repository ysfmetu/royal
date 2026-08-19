import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';
import { projects } from '../data/projects';

let hasError = false;

console.log('Starting video verification...\n');

const videosToVerify = [];
for (const p of projects) {
  if (p.videos) {
    for (const v of p.videos) {
      videosToVerify.push(v);
    }
  }
}

for (const video of videosToVerify) {
  if (!video.src) continue;

  const fullPath = path.join(process.cwd(), 'public', video.src);
  console.log(`\nVerifying: ${video.src}`);

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Video file not found: ${video.src}`);
    hasError = true;
    continue;
  }

  try {
    const probeCmd = `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt,width,height -show_entries format=format_name,duration -of json "${fullPath}"`;
    const probeResult = JSON.parse(execSync(probeCmd, { encoding: 'utf8' }));

    const format = probeResult.format;
    const stream = probeResult.streams[0];

    const isMp4 = format.format_name.includes('mp4');
    if (!isMp4) {
      console.error(`❌ Container is not MP4: ${format.format_name}`);
      hasError = true;
    } else {
      console.log('✅ Container is MP4');
    }

    if (stream.codec_name !== 'h264') {
      console.error(`❌ Video codec is not H.264: ${stream.codec_name}`);
      hasError = true;
    } else {
      console.log('✅ Video codec is H.264');
    }

    if (stream.pix_fmt !== 'yuv420p') {
      console.error(`❌ Pixel format is not yuv420p: ${stream.pix_fmt}`);
      hasError = true;
    } else {
      console.log('✅ Pixel format is yuv420p');
    }

    if (!format.duration || parseFloat(format.duration) <= 0) {
      console.error(`❌ Invalid duration: ${format.duration}`);
      hasError = true;
    } else {
      console.log(`✅ Duration is valid: ${parseFloat(format.duration).toFixed(6)}s`);
    }

    if (!stream.width || !stream.height || stream.width > 1920) {
      console.error(`❌ Invalid dimensions: ${stream.width}x${stream.height}`);
      hasError = true;
    } else {
      console.log(`✅ Dimensions are valid: ${stream.width}x${stream.height}`);
    }

    const audioCmd = `ffprobe -v error -select_streams a -show_entries stream=codec_name -of json "${fullPath}"`;
    const audioResult = JSON.parse(execSync(audioCmd, { encoding: 'utf8' }));
    if (audioResult.streams && audioResult.streams.length > 0) {
      console.error(`❌ Audio stream found! Video should be muted (an).`);
      hasError = true;
    } else {
      console.log('✅ No audio stream found.');
    }

  } catch (error) {
    console.error(`❌ Failed to verify ${video.src}:`, (error as Error).message);
    hasError = true;
  }
}

if (hasError) {
  console.error('\n❌ Video verification failed!');
  process.exit(1);
} else {
  console.log('\n✅ All videos verified successfully!');
  process.exit(0);
}
