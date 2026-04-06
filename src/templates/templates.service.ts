import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Template } from './schemas/template.schema';

const DEFAULT_TEMPLATES = [
  {
    slug: 'dramatic',
    name: 'Dramatic Reveal',
    description: 'Slow zoom, suspenseful music, big transformation energy. Best for dramatic before/after makeovers.',
    emoji: '🛁',
    musicStyle: 'dramatic-reveal.mp3',
    transitionStyle: 'slow-zoom',
  },
  {
    slug: 'fresh',
    name: 'Fresh & Clean',
    description: 'Bright, airy, pop music, "new dog energy". Best for fluffy, clean grooming results.',
    emoji: '✂️',
    musicStyle: 'fresh-clean.mp3',
    transitionStyle: 'dissolve',
  },
  {
    slug: 'fluff',
    name: 'Fluff to Puff',
    description: 'Zoom on the fluff, playful music, before looks like a mop. Best for double-coated breeds.',
    emoji: '🧸',
    musicStyle: 'fluff-to-puff.mp3',
    transitionStyle: 'zoom',
  },
  {
    slug: 'show',
    name: 'Show Stopper',
    description: 'Cinematic, dramatic lighting, powerful music. Best for show-quality grooming.',
    emoji: '🌟',
    musicStyle: 'show-stopper.mp3',
    transitionStyle: 'cinematic',
  },
  {
    slug: 'pawdorable',
    name: 'Pawdorable',
    description: 'Cute pet music, hearts/flourishes, puppy energy. Best for cute, shareable clips.',
    emoji: '😍',
    musicStyle: 'pawdorable.mp3',
    transitionStyle: 'bounce',
  },
];

@Injectable()
export class TemplatesService {
  constructor(
    @InjectModel(Template.name) private templateModel: Model<Template>,
  ) {}

  async findAll(): Promise<Template[]> {
    const templates = await this.templateModel.find().exec();
    if (templates.length === 0) {
      await this.seedDefaultTemplates();
      return this.templateModel.find().exec();
    }
    return templates;
  }

  async findBySlug(slug: string): Promise<Template | null> {
    return this.templateModel.findOne({ slug }).exec();
  }

  private async seedDefaultTemplates(): Promise<void> {
    for (const t of DEFAULT_TEMPLATES) {
      await this.templateModel.findOneAndUpdate(
        { slug: t.slug },
        t,
        { upsert: true, new: true },
      );
    }
  }
}
