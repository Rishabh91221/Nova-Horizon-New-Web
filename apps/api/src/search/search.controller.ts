import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { SearchService } from './search.service';

@Controller('admin/search')
@UseGuards(AdminGuard)
export class SearchController {
  constructor(private readonly search: SearchService) {}

  @Get()
  search_(@Query('q') q?: string) {
    return this.search.search(q);
  }
}
