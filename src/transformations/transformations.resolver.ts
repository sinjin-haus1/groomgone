import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Transformation } from './schemas/transformation.schema';
import { TransformationsService } from './transformations.service';
import { CreateTransformationInput, UpdateTransformationInput } from './dto/transformation.input';

@Resolver(() => Transformation)
export class TransformationsResolver {
  constructor(private readonly transformationsService: TransformationsService) {}

  @Query(() => [Transformation])
  async transformations(
    @Args('groomerId') groomerId: string,
  ): Promise<Transformation[]> {
    return this.transformationsService.findByGroomer(groomerId);
  }

  @Query(() => Transformation, { nullable: true })
  async transformation(
    @Args('id') id: string,
  ): Promise<Transformation | null> {
    return this.transformationsService.findById(id);
  }

  @Mutation(() => Transformation)
  async createTransformation(
    @Args('input') input: CreateTransformationInput,
  ): Promise<Transformation> {
    return this.transformationsService.create(input);
  }

  @Mutation(() => Transformation, { nullable: true })
  async updateTransformation(
    @Args('id') id: string,
    @Args('input') input: UpdateTransformationInput,
  ): Promise<Transformation | null> {
    return this.transformationsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteTransformation(@Args('id') id: string): Promise<boolean> {
    return this.transformationsService.delete(id);
  }
}
