import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Video } from './schemas/video.schema';
import { VideosService } from './videos.service';
import { CreateVideoInput, UpdateVideoInput } from './dto/video.input';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private readonly videosService: VideosService) {}

  @Query(() => [Video])
  async videos(@Args('groomerId') groomerId: string): Promise<Video[]> {
    return this.videosService.findByGroomer(groomerId);
  }

  @Query(() => Video, { nullable: true })
  async video(@Args('id') id: string): Promise<Video | null> {
    return this.videosService.findById(id);
  }

  @Mutation(() => Video)
  async createVideo(
    @Args('input') input: CreateVideoInput,
  ): Promise<Video> {
    return this.videosService.create(input);
  }

  @Mutation(() => Video, { nullable: true })
  async updateVideo(
    @Args('id') id: string,
    @Args('input') input: UpdateVideoInput,
  ): Promise<Video | null> {
    return this.videosService.update(id, input);
  }
}
