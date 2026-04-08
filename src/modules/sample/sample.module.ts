import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AxiosHelper } from '../../common/helpers/axios.helper';
import { SampleController } from './sample.controller';
import { SampleService } from './sample.service';

@Module({
  imports: [HttpModule],
  controllers: [SampleController],
  providers: [SampleService, AxiosHelper]
})
export class SampleModule {}
