import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { SocialService } from './social.service';

@Resolver()
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Query(() => String)
  async tiktokAuthUrl(
    @Args('redirectUri') redirectUri: string,
  ): Promise<string> {
    return this.socialService.getTikTokAuthUrl(redirectUri);
  }

  @Query(() => String)
  async instagramAuthUrl(
    @Args('redirectUri') redirectUri: string,
  ): Promise<string> {
    return this.socialService.getInstagramAuthUrl(redirectUri);
  }

  @Mutation(() => Boolean)
  async postToTiktok(
    @Args('accessToken') accessToken: string,
    @Args('openId') openId: string,
    @Args('videoUrl') videoUrl: string,
    @Args('caption') caption: string,
    @Args('hashtags', { type: () => [String] }) hashtags: string[],
  ): Promise<boolean> {
    try {
      await this.socialService.postToTikTok(accessToken, openId, videoUrl, caption, hashtags);
      return true;
    } catch {
      return false;
    }
  }
}
