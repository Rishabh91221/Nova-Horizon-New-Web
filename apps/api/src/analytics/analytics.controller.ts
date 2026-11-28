import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { AnalyticsService } from './analytics.service';

@Controller('admin/analytics')
@UseGuards(AdminGuard)
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  /** Everything the executive dashboard needs in one request. */
  @Get('overview')
  overview() {
    return this.analytics.overview();
  }

  /** CSV export. Returns the filename and text so the browser can save it. */
  @Get('report')
  report(@Query('name') name = '') {
    return this.analytics.report(name as 'revenue' | 'invoices' | 'pipeline' | 'tickets');
  }
}
