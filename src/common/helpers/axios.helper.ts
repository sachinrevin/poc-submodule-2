import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AxiosHelper {
  constructor(private readonly httpService: HttpService) {}

  async getSampleData(url: string): Promise<unknown> {
    const response = await firstValueFrom(this.httpService.get(url));
    return response.data;
  }
}
