import { Module } from '@nestjs/common';
import { JobController } from './job.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Job, JobSchema } from './schema/jobSchema';
import { JobService } from './job.service';
import { AuthModule } from 'src/auth/auth.module';
import { JwtGuard } from 'src/auth/guards/jwt.guard';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Job.name, schema: JobSchema }]),
    AuthModule
  ],
  controllers: [JobController],
  providers: [JobService, JwtGuard],
})
export class JobModule { }
