import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  UseGuards 
} from '@nestjs/common';
import { JobService } from './job.service'; // You'll need to create this
import { CreateJobDto } from './dto/create-job.dto';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
// import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('jobs') // This sets the base prefix to /jobs
export class JobController {
  constructor(private readonly jobService: JobService) {}

  // GET /jobs/:id
  @Get(':id')
    @UseGuards(JwtGuard)

  // @UseGuards(JwtAuthGuard)
  async getJobs(@Param('id') id: string) {
    return this.jobService.findAllByUser(id);
  }

  // GET /jobs/viewOne/:id
  @Get('viewOne/:id')
  async getOneJob(@Param('id') id: string) {
    return this.jobService.findOne(id);
  }

  // POST /jobs
  @Post()
  async postJob(@Body() createJobDto: CreateJobDto) {
    return this.jobService.create(createJobDto);
  }

  // PUT /jobs/:id
  @Put(':id')
  async editJob(
    @Param('id') id: string, 
    @Body() updateJobDto: CreateJobDto // Usually you'd use an UpdateJobDto here
  ) {
    return this.jobService.update(id, updateJobDto);
  }

  // DELETE /jobs/:id
  @Delete(':id')
  async deleteJob(@Param('id') id: string) {
    return this.jobService.remove(id);
  }
}