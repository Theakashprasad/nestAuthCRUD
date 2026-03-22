import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobDocument = Job & Document;

@Schema({ timestamps: true })
export class Job {
  @Prop({ type: Types.ObjectId, ref: 'User' })
  user: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  companyId: string;

  @Prop({ required: true })
  country: string;

  @Prop({ required: true })
  city: string;

  @Prop({ default: false })
  fullyRemote: boolean;

  @Prop()
  minSalary?: number;

  @Prop()
  maxSalary?: number;

  @Prop({ type: String, enum: ['Yearly', 'Monthly', 'Hourly'] })
  salaryType: string;

  @Prop({ required: true })
  description: string;

  @Prop()
  tags?: string;

  @Prop()
  jobRole?: string;

  @Prop()
  educationLevel?: string;

  @Prop()
  experienceLevel?: string;

  @Prop()
  jobType?: string;

  @Prop()
  jobLevel?: string;

  @Prop()
  expirationDate?: Date;
}

export const JobSchema = SchemaFactory.createForClass(Job);