import { readFileSync } from 'fs';
import { execSync } from 'child_process';
import path from 'path';

// Parse published video manifest
const manifestPath = path.join(process.cwd(), 'content-assets/royal-peyzaj/published-video-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

let hasError = false;

console.log('Starting video verification...');

for (const video of manifest) {
  if (video.source_type === 'legacy-whatsapp-video') {
    continue;
  }
  
  if (!video.public_path) continue;

  const fullPath = path.join(process.cwd(), 'public', video.public_path);
  console.log(`\nVerifying: ${video.public_path}`);

  try {
    // Check with ffprobe
    const probeCmd = `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt,width,height -show_entries format=format_name,duration -of json "${fullPath}"`;
    const probeResult = JSON.parse(execSync(probeCmd, { encoding: 'utf8' }));

    const format = probeResult.format;
    const stream = probeResult.streams[0];

    // Check Container
    const isMp4 = format.format_name.includes('mp4');
    if (!isMp4) {
      console.error(`❌ Container is not MP4: ${format.format_name}`);
      hasError = true;
    } else {
      console.log('✅ Container is MP4');
    }

    // Check Video Codec
    if (stream.codec_name !== 'h264') {
      console.error(`❌ Video codec is not H.264: ${stream.codec_name}`);
      hasError = true;
    } else {
      console.log('✅ Video codec is H.264');
    }

    // Check Pixel Format
    if (stream.pix_fmt !== 'yuv420p') {
      console.error(`❌ Pixel format is not yuv420p: ${stream.pix_fmt}`);
      hasError = true;
    } else {
      console.log('✅ Pixel format is yuv420p');
    }

    // Check Duration
    if (!format.duration || parseFloat(format.duration) <= 0) {
      console.error(`❌ Invalid duration: ${format.duration}`);
      hasError = true;
    } else {
      console.log(`✅ Duration is valid: ${format.duration}s`);
    }

    // Check Dimensions
    if (!stream.width || !stream.height || stream.width > 1920) {
      console.error(`❌ Invalid dimensions: ${stream.width}x${stream.height}`);
      hasError = true;
    } else {
      console.log(`✅ Dimensions are valid: ${stream.width}x${stream.height}`);
    }

    // Check Audio (Should be removed)
    const audioCmd = `ffprobe -v error -select_streams a -show_entries stream=codec_name -of json "${fullPath}"`;
    const audioResult = JSON.parse(execSync(audioCmd, { encoding: 'utf8' }));
    if (audioResult.streams && audioResult.streams.length > 0) {
      console.error(`❌ Audio stream found! Video should be muted (an).`);
      hasError = true;
    } else {
      console.log('✅ No audio stream found.');
    }

  } catch (error) {
    console.error(`❌ Failed to verify ${video.public_path}:`, (error as Error).message);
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
