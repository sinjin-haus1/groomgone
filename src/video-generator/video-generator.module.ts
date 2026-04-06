import { Module } from '@nestjs/common';
import { VideoGeneratorService } from './video-generator.service';
import { TransformationsModule } from '../transformations/transformations.module';
import { TemplatesModule } from '../templates/templates.module';
import { OpenAiModule } from './open-ai.module';

@Module({
  imports: [TransformationsModule, TemplatesModule, OpenAiModule],
  providers: [VideoGeneratorService],
  exports: [VideoGeneratorService],
})
export class VideoGeneratorModule {}
