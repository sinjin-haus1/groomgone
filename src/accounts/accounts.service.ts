import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SocialAccount } from './schemas/social-account.schema';

@Injectable()
export class AccountsService {
  constructor(
    @InjectModel(SocialAccount.name)
    private socialAccountModel: Model<SocialAccount>,
  ) {}

  async findByGroomer(groomerId: string): Promise<SocialAccount[]> {
    return this.socialAccountModel.find({ groomerId, isActive: true }).exec();
  }

  async findByGroomerAndPlatform(
    groomerId: string,
    platform: string,
  ): Promise<SocialAccount | null> {
    return this.socialAccountModel
      .findOne({ groomerId, platform, isActive: true })
      .exec();
  }

  async connect(
    groomerId: string,
    platform: string,
    accessToken: string,
    platformUsername?: string,
    expiresAt?: Date,
  ): Promise<SocialAccount> {
    // Deactivate existing connection for this platform
    await this.socialAccountModel.updateMany(
      { groomerId, platform },
      { $set: { isActive: false } },
    );

    const account = new this.socialAccountModel({
      groomerId,
      platform,
      accessToken,
      platformUsername,
      expiresAt,
      isActive: true,
    });
    return account.save();
  }

  async disconnect(groomerId: string, platform: string): Promise<boolean> {
    const result = await this.socialAccountModel.updateMany(
      { groomerId, platform },
      { $set: { isActive: false } },
    );
    return result.modifiedCount > 0;
  }
}
