import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Transformation, TransformationSchema } from './schemas/transformation.schema';
import { TransformationsResolver } from './transformations.resolver';
import { TransformationsService } from './transformations.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transformation.name, schema: TransformationSchema },
    ]),
  ],
  providers: [TransformationsResolver, TransformationsService],
  exports: [TransformationsService],
})
export class TransformationsModule {}
