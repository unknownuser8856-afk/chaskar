import { Worker, Queue } from 'bullmq';
import IORedis from 'ioredis';
import ffmpeg from 'fluent-ffmpeg';
import ffprobeStatic from 'ffprobe-static';
import fs from 'fs';
import path from 'path';
import cloudinary from '../src/utils/cloudinaryHelper.js';

const connection = new IORedis(process.env.REDIS_URL || 'redis://redis:6379');
const videoQueue = new Queue('video-processing', { connection });

// Worker
const worker = new Worker('video-processing', async job => {
  const { filePath, videoId } = job.data;
  // use ffprobe to get duration and generate thumbnail
  return new Promise((resolve, reject)=>{
    ffmpeg.ffprobe(filePath, async (err, metadata)=>{
      if(err) return reject(err);
      const duration = Math.floor(metadata.format.duration || 0);
      // generate thumbnail
      const thumbPath = path.join(path.dirname(filePath), `${path.basename(filePath)}.jpg`);
      ffmpeg(filePath).screenshots({ timestamps: ['10%'], filename: path.basename(thumbPath), folder: path.dirname(filePath), size: '640x?' });
      // upload thumbnail to cloudinary
      // (assuming cloudinary configured)
      try{
        const res = await cloudinary.uploader.upload(thumbPath, { folder: 'skillshare_thumbs' });
        fs.unlinkSync(thumbPath);
        // update DB via API or direct DB call (left as TODO)
        resolve({ duration, thumb: res.secure_url });
      }catch(e){ console.error(e); resolve({ duration }); }
    });
  });
}, { connection });

console.log('Worker started');
