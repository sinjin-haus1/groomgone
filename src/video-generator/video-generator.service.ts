import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TransformationsService } from '../transformations/transformations.service';
import { TemplatesService } from '../templates/templates.service';
import { OpenAiService } from './open-ai.service';
import { CloudinaryService } from './cloudinary.service';
import { v4 as uuidv4 } from 'uuid';
import * as ffmpeg from 'fluent-ffmpeg';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class VideoGeneratorService {
  constructor(
    private readonly transformationsService: TransformationsService,
    private readonly templatesService: TemplatesService,
    private readonly openAiService: OpenAiService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generate a grooming transformation video
   * 1. Generate viral hook + caption + hashtags via GPT-4o-mini
   * 2. Generate TTS voiceover
   * 3. Render video with FFmpeg (Ken Burns effect, music, captions)
   * 4. Upload to Cloudinary
   */
  async generateVideo(transformationId: string): Promise<string> {
    const transformation = await this.transformationsService.findById(transformationId);
    if (!transformation) {
      throw new Error(`Transformation ${transformationId} not found`);
    }

    // Mark as generating
    await this.transformationsService.updateStatus(transformationId, 'generating');

    try {
      // 1. Generate hook + caption + hashtags
      const hookResult = await this.openAiService.generateViralHook(
        transformation.dogName,
        transformation.breed,
        transformation.style,
      );

      // 2. Generate TTS voiceover
      const voiceoverUrl = await this.openAiService.generateVoiceover(hookResult.hook);

      // 3. Get template config
      const template = await this.templatesService.findBySlug(transformation.style);
      if (!template) {
        throw new Error(`Template ${transformation.style} not found`);
      }

      // 4. Download images to temp files
      const tempDir = path.join('/tmp', 'groomgone', uuidv4());
      fs.mkdirSync(tempDir, { recursive: true });

      const beforePath = path.join(tempDir, 'before.jpg');
      const afterPath = path.join(tempDir, 'after.jpg');
      const voiceoverPath = path.join(tempDir, 'voiceover.mp3');

      await this.downloadFile(transformation.beforeImageUrl, beforePath);
      await this.downloadFile(transformation.afterImageUrl, afterPath);
      await this.downloadFile(voiceoverUrl, voiceoverPath);

      // 5. Render video with FFmpeg
      const outputPath = path.join(tempDir, `output-${uuidv4()}.mp4`);
      await this.renderVideo(
        beforePath,
        afterPath,
        voiceoverPath,
        outputPath,
        hookResult.caption,
        template.musicStyle,
        template.transitionStyle,
      );

      // 6. Upload to Cloudinary
      const videoUrl = await this.cloudinaryService.uploadVideo(outputPath);

      // 7. Update transformation
      await this.transformationsService.updateStatus(transformationId, 'ready', {
        viralHook: hookResult.hook,
        caption: hookResult.caption,
        hashtags: hookResult.hashtags,
        voiceoverUrl,
        renderedVideoUrl: videoUrl,
      });

      // Cleanup
      fs.rmSync(tempDir, { recursive: true, force: true });

      return videoUrl;
    } catch (error) {
      await this.transformationsService.updateStatus(transformationId, 'failed', {
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
      });
      throw error;
    }
  }

  /**
   * Render video using FFmpeg with Ken Burns effect, music, and captions
   */
  private async renderVideo(
    beforePath: string,
    afterPath: string,
    voiceoverPath: string,
    outputPath: string,
    caption: string,
    musicStyle: string,
    transitionStyle: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const duration = 15; // 15-second video
      const musicPath = this.getMusicPath(musicStyle);

      let command = ffmpeg()
        // Create slideshow: before image for 3s, after image for remaining time
        .input(beforePath)
        .loop(3)
        .input(afterPath)
        .loop(duration - 3)
        .complexFilter([
          // Ken Burns zoom effect on before image
          `[0:v]scale=1080:1920,setpts=0.5*PTS,zoompan=z='min(zoom+0.001,1.5)':d=75:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)',scale=1080:1920[before]`,
          // Ken Burns zoom effect on after image (reverse direction)
          `[1:v]scale=1080:1920,setpts=0.5*PTS,zoompan=z='max(zoom-0.001,1.0)':d=${(duration - 3) * 25}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)',scale=1080:1920[after]`,
          // Transition
          `[before][after]${this.getTransitionFilter(transitionStyle)}[video]`,
          // Add caption overlay
          `[video]drawtext=text='${caption.replace(/'/g, "\\'")}':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=h-200:enable='between(t,2,${duration - 1})':shadowcolor=black@0.5:shadowx=2:shadowy=2[out]`,
        ])
        .outputOptions(['-map', '[out]', '-map', '2:a'])
        .input(voiceoverPath)
        .input(musicPath)
        .inputFormat('lavfi')
        .audioFilters(`volume=0.3`)
        .outputOptions([
          '-c:v', 'libx264',
          '-preset', 'fast',
          '-crf', '23',
          '-c:a', 'aac',
          '-b:a', '128k',
          '-shortest',
          '-t', String(duration),
        ])
        .output(outputPath);

      command.on('end', () => resolve());
      command.on('error', (err) => reject(err));
      command.run();
    });
  }

  private getTransitionFilter(style: string): string {
    switch (style) {
      case 'dissolve':
        return 'dissolve=';
      case 'slow-zoom':
        return 'overlay=0:0:eof=pass';
      case 'zoom':
        return 'overlay=0:0:eof=pass';
      case 'cinematic':
        return 'fade=in:0:30';
      case 'bounce':
        return 'overlay=0:0:eof=pass';
      default:
        return 'dissolve=';
    }
  }

  private getMusicPath(style: string): string {
    // Music files stored locally — in production these would be Cloudinary URLs
    const musicDir = '/tmp/groomgone/music';
    const musicMap: Record<string, string> = {
      'dramatic-reveal.mp3': `${musicDir}/dramatic.mp3`,
      'fresh-clean.mp3': `${musicDir}/fresh.mp3`,
      'fluff-to-puff.mp3': `${musicDir}/fluff.mp3`,
      'show-stopper.mp3': `${musicDir}/show.mp3`,
      'pawdorable.mp3': `${musicDir}/pawdorable.mp3`,
    };
    // Return a silent audio file as fallback (music would be loaded from Cloudinary in production)
    return 'anullsrc=r=44100:cl=stereo';
  }

  private async downloadFile(url: string, destPath: string): Promise<void> {
    const axios = (await import('axios')).default;
    const response = await axios({ url, responseType: 'stream' });
    const writer = fs.createWriteStream(destPath);
    response.data.pipe(writer);
    return new Promise((resolve, reject) => {
      writer.on('finish', resolve);
      writer.on('error', reject);
    });
  }
}
