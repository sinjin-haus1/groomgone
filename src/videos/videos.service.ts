import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video } from './schemas/video.schema';
import { CreateVideoInput, UpdateVideoInput } from './dto/video.input';

@Injectable()
export class VideosService {
  constructor(
    @InjectModel(Video.name) private videoModel: Model<Video>,
  ) {}

  async findByGroomer(groomerId: string): Promise<Video[]> {
    return this.videoModel
      .find({ groomerId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<Video | null> {
    return this.videoModel.findById(id).exec();
  }

  async create(input: CreateVideoInput): Promise<Video> {
    const video = new this.videoModel({
      ...input,
      status: 'pending',
    });
    return video.save();
  }

  async update(
    id: string,
    input: UpdateVideoInput,
  ): Promise<Video | null> {
    return this.videoModel
      .findByIdAndUpdate(id, { $set: input }, { new: true })
      .exec();
  }
}
