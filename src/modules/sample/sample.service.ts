import { Injectable } from '@nestjs/common';
import { AxiosHelper } from '../../common/helpers/axios.helper';

@Injectable()
export class SampleService {
  constructor(private readonly axiosHelper: AxiosHelper) {}

  getHealth() {
    return {
      service: 'poc-submodule-2',
      status: 'ok',
      timestamp: new Date().toISOString()
    };
  }

  getUsers() {
    return {
      service: 'poc-submodule-2',
      users: [
        { id: 1, name: 'Project 2 Carol' },
        { id: 2, name: 'Project 2 Dave' }
      ]
    };
  }

  async getData() {
    const remoteSample = await this.axiosHelper.getSampleData('https://jsonplaceholder.typicode.com/todos/2');

    return {
      service: 'poc-submodule-2',
      source: 'axios-helper',
      remoteSample
    };
  }
}
