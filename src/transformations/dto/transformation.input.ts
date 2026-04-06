import { InputType, Field } from '@nestjs/graphql';
import { IsOptional, IsEnum } from 'class-validator';

export enum TransformationStyle {
  DRAMATIC = 'dramatic',
  FRESH = 'fresh',
  FLUFF = 'fluff',
  SHOW = 'show',
  PAWDORABLE = 'pawdorable',
}

@InputType()
export class CreateTransformationInput {
  @Field()
  groomerId: string;

  @Field()
  dogName: string;

  @Field({ nullable: true })
  @IsOptional()
  breed?: string;

  @Field()
  beforeImageUrl: string;

  @Field()
  afterImageUrl: string;

  @Field(() => TransformationStyle)
  @IsEnum(TransformationStyle)
  style: TransformationStyle;
}

@InputType()
export class UpdateTransformationInput {
  @Field({ nullable: true })
  @IsOptional()
  viralHook?: string;

  @Field({ nullable: true })
  @IsOptional()
  caption?: string;

  @Field({ nullable: true })
  @IsOptional()
  hashtags?: string;

  @Field({ nullable: true })
  @IsOptional()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  renderedVideoUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  status?: string;

  @Field({ nullable: true })
  @IsOptional()
  errorMessage?: string;
}
