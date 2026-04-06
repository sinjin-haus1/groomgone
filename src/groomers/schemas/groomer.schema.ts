import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class Groomer {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  email: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Prop()
  hashedPassword?: string;

  @Field({ nullable: true })
  @Prop()
  businessName?: string;

  @Field({ nullable: true })
  @Prop()
  phone?: string;

  @Field({ nullable: true })
  @Prop()
  website?: string;

  @Field({ nullable: true })
  @Prop()
  instagram?: string;

  @Field({ nullable: true })
  @Prop()
  tiktok?: string;

  @Field({ nullable: true })
  @Prop()
  profileImageUrl?: string;

  @Field()
  @Prop({ default: 'free' })
  plan: string;

  @Field()
  @Prop({ default: 0 })
  videosThisMonth: number;

  @Field()
  @Prop({ default: true })
  isActive: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type GroomerDocument = Groomer & Document;
export const GroomerSchema = SchemaFactory.createForClass(Groomer);
