import { Resolver, Query, Args } from '@nestjs/graphql';
import { Template } from './schemas/template.schema';
import { TemplatesService } from './templates.service';

@Resolver(() => Template)
export class TemplatesResolver {
  constructor(private readonly templatesService: TemplatesService) {}

  @Query(() => [Template])
  async templates(): Promise<Template[]> {
    return this.templatesService.findAll();
  }

  @Query(() => Template, { nullable: true })
  async template(@Args('slug') slug: string): Promise<Template | null> {
    return this.templatesService.findBySlug(slug);
  }
}
