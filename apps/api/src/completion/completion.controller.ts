import { BadRequestException, Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { idParam } from '../common/validate';
import { CompletionService } from './completion.service';

@Controller('admin/projects')
@UseGuards(AdminGuard)
export class CompletionController {
  constructor(private readonly completion: CompletionService) {}

  /** JSON by default. ?format=csv returns { filename, csv } for download, matching the analytics export. */
  @Get(':id/completion-report')
  async report(@Param('id') id: string, @Query('format') format?: string) {
    const projectId = idParam(id);
    if (format === undefined || format === 'json') return this.completion.report(projectId);
    if (format === 'csv') return this.completion.csv(projectId);
    throw new BadRequestException('format must be json or csv');
  }
}
