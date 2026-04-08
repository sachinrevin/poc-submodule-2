import { Controller, Get } from '@nestjs/common';
import { SampleService } from './sample.service';

@Controller()
export class SampleController {
  constructor(private readonly sampleService: SampleService) {}

  @Get('health')
  getHealth() {
    return this.sampleService.getHealth();
  }

  @Get('users')
  getUsers() {
    return this.sampleService.getUsers();
  }

  @Get('data')
  getData() {
    return this.sampleService.getData();
  }
}
