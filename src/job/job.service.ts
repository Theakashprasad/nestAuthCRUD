import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateJobDto } from './dto/create-job.dto';
import { Job } from './schema/jobSchema';

@Injectable()
export class JobService {
  constructor(
    @InjectModel(Job.name) private jobModel: Model<Job>,
  ) {}

  /**
   * Get all jobs by company ID
   */
  async findAllByUser(companyId: string): Promise<Job[]> {
    try {
      return await this.jobModel
        .find({ companyId })
        .sort({ createdAt: -1 })
        .exec();
    } catch (error) { 
      console.error("Get Jobs By Company Error:", error);
      throw new InternalServerErrorException('Error fetching jobs');
    }
  }

  /**
   * Get a single job by ID
   */
  async findOne(id: string): Promise<Job> {
    try {
      const job = await this.jobModel.findById(id).exec();
      if (!job) {
        throw new NotFoundException(`Job with ID ${id} not found`);
      }
      return job;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error fetching job details');
    }
  }

  /**
   * Create a new job
   * Note: userId can be passed from the controller (extracted from req.user)
   */
  async create(createJobDto: CreateJobDto, userId?: string): Promise<Job> {
    try {
      const jobData = { ...createJobDto };
      if (userId) {
        jobData['user'] = userId;
      }
      
      const newJob = new this.jobModel(jobData);
      return await newJob.save();
    } catch (error) {
      console.error("Post Job Error:", error);
      throw new InternalServerErrorException('Error creating job');
    }
  }

  /**
   * Update a job
   */
  async update(id: string, updateData: Partial<CreateJobDto>): Promise<Job> {
    try {
      const updatedJob = await this.jobModel
        .findByIdAndUpdate(id, updateData, {
          new: true,
          runValidators: true,
        })
        .exec();

      if (!updatedJob) {
        throw new NotFoundException(`Job with ID ${id} not found`);
      }
      return updatedJob;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error updating job');
    }
  }

  /**
   * Delete a job
   */
  async remove(id: string): Promise<Job> {
    try {
      const deletedJob = await this.jobModel.findByIdAndDelete(id).exec();

      if (!deletedJob) {
        throw new NotFoundException(`Job with ID ${id} not found`);
      }
      return deletedJob;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Error deleting job');
    }
  }
}