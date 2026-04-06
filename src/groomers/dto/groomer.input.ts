import { InputType, Field, PartialType, registerEnumType } from '@nestjs/graphql';
import { IsEmail, IsOptional, IsEnum, MinLength } from 'class-validator';

export enum GroomerPlan {
  FREE = 'free',
  TIER1 = 'tier1',
  TIER2 = 'tier2',
  TIER3 = 'tier3',
}

registerEnumType(GroomerPlan, { name: 'GroomerPlan' });

@InputType()
export class CreateGroomerInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @MinLength(8)
  password: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  businessName?: string;

  @Field({ nullable: true })
  @IsOptional()
  phone?: string;

  @Field({ nullable: true })
  @IsOptional()
  website?: string;
}

@InputType()
export class UpdateGroomerInput extends PartialType(CreateGroomerInput) {
  @Field({ nullable: true })
  @IsOptional()
  plan?: GroomerPlan;

  @Field({ nullable: true })
  @IsOptional()
  instagram?: string;

  @Field({ nullable: true })
  @IsOptional()
  tiktok?: string;

  @Field({ nullable: true })
  @IsOptional()
  profileImageUrl?: string;
}

@InputType()
export class GroomerWhereInput {
  @Field({ nullable: true })
  @IsOptional()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  id?: string;
}
