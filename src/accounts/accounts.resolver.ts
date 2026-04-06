import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { SocialAccount } from './schemas/social-account.schema';
import { AccountsService } from './accounts.service';

@Resolver(() => SocialAccount)
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Query(() => [SocialAccount])
  async socialAccounts(
    @Args('groomerId') groomerId: string,
  ): Promise<SocialAccount[]> {
    return this.accountsService.findByGroomer(groomerId);
  }

  @Mutation(() => SocialAccount)
  async connectSocialAccount(
    @Args('groomerId') groomerId: string,
    @Args('platform') platform: string,
    @Args('accessToken') accessToken: string,
    @Args('platformUsername', { nullable: true }) platformUsername?: string,
    @Args('expiresAt', { nullable: true }) expiresAt?: Date,
  ): Promise<SocialAccount> {
    return this.accountsService.connect(groomerId, platform, accessToken, platformUsername, expiresAt);
  }

  @Mutation(() => Boolean)
  async disconnectSocialAccount(
    @Args('groomerId') groomerId: string,
    @Args('platform') platform: string,
  ): Promise<boolean> {
    return this.accountsService.disconnect(groomerId, platform);
  }
}
