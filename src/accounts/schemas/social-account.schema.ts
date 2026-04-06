import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
@Schema({ timestamps: true })
export class SocialAccount {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ required: true, ref: 'Groomer' })
  groomerId: string;

  @Field()
  @Prop({ required: true })
  platform: string;

  @Field({ nullable: true })
  @Prop()
  platformUserId?: string;

  @Field({ nullable: true })
  @Prop()
  platformUsername?: string;

  @Field()
  @Prop({ required: true })
  accessToken: string;

  @Field({ nullable: true })
  @Prop()
  refreshToken?: string;

  @Field()
  @Prop()
  expiresAt?: Date;

  @Field()
  @Prop({ default: true })
  isActive: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type SocialAccountDocument = SocialAccount & Document;
export const SocialAccountSchema = SchemaFactory.createForClass(SocialAccount);
