import { InputType, Field } from '@nestjs/graphql';
import { IsEnum } from 'class-validator';

export enum VideoPlatform {
  TIKTOK = 'tiktok',
  INSTAGRAM = 'instagram',
  YOUTUBE = 'youtube',
}

@InputType()
export class CreateVideoInput {
  @Field()
  groomerId: string;

  @Field()
  transformationId: string;

  @Field()
  videoUrl: string;

  @Field()
  thumbnailUrl: string;

  @Field(() => VideoPlatform)
  @IsEnum(VideoPlatform)
  platform: VideoPlatform;

  @Field()
  duration: number;
}

@InputType()
export class UpdateVideoInput {
  @Field({ nullable: true })
  @IsEnum(['pending', 'uploading', 'posted', 'failed'])
  status?: string;

  @Field({ nullable: true })
  platformVideoId?: string;

  @Field({ nullable: true })
  errorMessage?: string;

  @Field({ nullable: true })
  views?: number;

  @Field({ nullable: true })
  likes?: number;

  @Field({ nullable: true })
  shares?: number;
}
