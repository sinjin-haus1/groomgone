import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Groomer } from './schemas/groomer.schema';
import { GroomersService } from './groomers.service';
import { CreateGroomerInput, UpdateGroomerInput } from './dto/groomer.input';

@Resolver(() => Groomer)
export class GroomersResolver {
  constructor(private readonly groomersService: GroomersService) {}

  @Query(() => [Groomer])
  async groomers(): Promise<Groomer[]> {
    return this.groomersService.findAll();
  }

  @Query(() => Groomer, { nullable: true })
  async groomer(
    @Args('email') email: string,
  ): Promise<Groomer | null> {
    return this.groomersService.findByEmail(email);
  }

  @Mutation(() => Groomer)
  async createGroomer(
    @Args('input') input: CreateGroomerInput,
  ): Promise<Groomer> {
    return this.groomersService.create(input);
  }

  @Mutation(() => Groomer, { nullable: true })
  async updateGroomer(
    @Args('id') id: string,
    @Args('input') input: UpdateGroomerInput,
  ): Promise<Groomer | null> {
    return this.groomersService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteGroomer(@Args('id') id: string): Promise<boolean> {
    return this.groomersService.delete(id);
  }
}
