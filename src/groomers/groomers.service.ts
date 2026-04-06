import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Groomer } from './schemas/groomer.schema';
import { CreateGroomerInput, UpdateGroomerInput } from './dto/groomer.input';
import * as crypto from 'crypto';

@Injectable()
export class GroomersService {
  constructor(
    @InjectModel(Groomer.name) private groomerModel: Model<Groomer>,
  ) {}

  async findAll(): Promise<Groomer[]> {
    return this.groomerModel.find().exec();
  }

  async findByEmail(email: string): Promise<Groomer | null> {
    return this.groomerModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<Groomer | null> {
    return this.groomerModel.findById(id).exec();
  }

  async create(input: CreateGroomerInput): Promise<Groomer> {
    const hashedPassword = crypto
      .createHash('sha256')
      .update(input.password)
      .digest('hex');
    const groomer = new this.groomerModel({
      ...input,
      hashedPassword,
    });
    return groomer.save();
  }

  async update(id: string, input: UpdateGroomerInput): Promise<Groomer | null> {
    if (input.password) {
      (input as any).hashedPassword = crypto
        .createHash('sha256')
        .update(input.password)
        .digest('hex');
      delete (input as any).password;
    }
    return this.groomerModel
      .findByIdAndUpdate(id, { $set: input }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.groomerModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async incrementVideoCount(id: string): Promise<void> {
    await this.groomerModel.findByIdAndUpdate(id, {
      $inc: { videosThisMonth: 1 },
    });
  }
}
