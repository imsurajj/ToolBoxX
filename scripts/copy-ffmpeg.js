const fs = require('fs');
const path = require('path');

const ffmpegCorePath = path.join(__dirname, '../node_modules/@ffmpeg/core/dist');
const publicPath = path.join(__dirname, '../public');

// Create public directory if it doesn't exist
if (!fs.existsSync(publicPath)) {
  fs.mkdirSync(publicPath);
}

// Copy FFmpeg files
['ffmpeg-core.js', 'ffmpeg-core.wasm'].forEach(file => {
  const sourcePath = path.join(ffmpegCorePath, file);
  const destPath = path.join(publicPath, file);
  
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`Copied ${file} to public directory`);
  } else {
    console.error(`Could not find ${file} in @ffmpeg/core/dist`);
  }
}); 