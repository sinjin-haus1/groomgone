import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Groomer, GroomerSchema } from './schemas/groomer.schema';
import { GroomersResolver } from './groomers.resolver';
import { GroomersService } from './groomers.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Groomer.name, schema: GroomerSchema }]),
  ],
  providers: [GroomersResolver, GroomersService],
  exports: [GroomersService],
})
export class GroomersModule {}
