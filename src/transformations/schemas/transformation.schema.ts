import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Transformation {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ required: true, ref: 'Groomer' })
  groomerId: string;

  @Field()
  @Prop({ required: true })
  dogName: string;

  @Field({ nullable: true })
  @Prop()
  breed?: string;

  @Field()
  @Prop({ required: true })
  beforeImageUrl: string;

  @Field()
  @Prop({ required: true })
  afterImageUrl: string;

  @Field()
  @Prop({ required: true })
  style: string;

  @Field({ nullable: true })
  @Prop()
  viralHook?: string;

  @Field({ nullable: true })
  @Prop()
  caption?: string;

  @Field({ nullable: true })
  @Prop()
  hashtags?: string;

  @Field({ nullable: true })
  @Prop()
  voiceoverUrl?: string;

  @Field({ nullable: true })
  @Prop()
  renderedVideoUrl?: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field({ nullable: true })
  @Prop()
  errorMessage?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type TransformationDocument = Transformation & Document;
export const TransformationSchema = SchemaFactory.createForClass(Transformation);
