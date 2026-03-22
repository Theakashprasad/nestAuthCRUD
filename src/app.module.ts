import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { JobService } from './job/job.service';
import { JobModule } from './job/job.module';

@Module({
  imports: [AuthModule, MongooseModule.forRoot('mongodb://127.0.0.1:27017/todo-app'), UserModule, JobModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {} 
