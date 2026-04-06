import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Video {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ required: true, ref: 'Groomer' })
  groomerId: string;

  @Field()
  @Prop({ required: true, ref: 'Transformation' })
  transformationId: string;

  @Field()
  @Prop({ required: true })
  videoUrl: string;

  @Field()
  @Prop({ required: true })
  thumbnailUrl: string;

  @Field()
  @Prop({ required: true })
  duration: number;

  @Field()
  @Prop({ required: true })
  platform: string;

  @Field({ nullable: true })
  @Prop()
  platformVideoId?: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field({ nullable: true })
  @Prop()
  errorMessage?: string;

  @Field({ nullable: true })
  @Prop()
  views?: number;

  @Field({ nullable: true })
  @Prop()
  likes?: number;

  @Field({ nullable: true })
  @Prop()
  shares?: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type VideoDocument = Video & Document;
export const VideoSchema = SchemaFactory.createForClass(Video);
