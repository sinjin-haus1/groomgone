import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transformation } from './schemas/transformation.schema';
import { CreateTransformationInput, UpdateTransformationInput } from './dto/transformation.input';

@Injectable()
export class TransformationsService {
  constructor(
    @InjectModel(Transformation.name)
    private transformationModel: Model<Transformation>,
  ) {}

  async findByGroomer(groomerId: string): Promise<Transformation[]> {
    return this.transformationModel
      .find({ groomerId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<Transformation | null> {
    return this.transformationModel.findById(id).exec();
  }

  async create(input: CreateTransformationInput): Promise<Transformation> {
    const transformation = new this.transformationModel({
      ...input,
      status: 'pending',
    });
    return transformation.save();
  }

  async update(
    id: string,
    input: UpdateTransformationInput,
  ): Promise<Transformation | null> {
    return this.transformationModel
      .findByIdAndUpdate(id, { $set: input }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.transformationModel
      .findByIdAndDelete(id)
      .exec();
    return !!result;
  }

  async updateStatus(
    id: string,
    status: string,
    additionalFields?: Partial<Transformation>,
  ): Promise<Transformation | null> {
    return this.transformationModel
      .findByIdAndUpdate(
        id,
        { $set: { status, ...additionalFields } },
        { new: true },
      )
      .exec();
  }
}
