import { Body, Controller, Get, HttpCode, Ip, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { z } from 'zod';
import { AdminGuard } from '../auth/admin.guard';
import { idParam, parse } from '../common/validate';
import { OBJECTIVE_METRICS } from './executive.rules';
import { ExecutiveService } from './executive.service';

const objectiveSchema = z.object({
  title: z.string().trim().min(3).max(120),
  metric: z.enum(OBJECTIVE_METRICS),
  target: z.number().finite().min(0).max(1e12),
  periodEnd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a date as YYYY-MM-DD'),
});

@Controller('admin/executive')
@UseGuards(AdminGuard)
export class ExecutiveController {
  constructor(private readonly executive: ExecutiveService) {}

  private actor(req: Request & { adminUser?: string }) {
    return req.adminUser as string;
  }

  @Get('alerts')
  alerts() {
    return this.executive.alerts();
  }

  /** Client retention, 90-day windows: previous 90 days against the latest 90. */
  @Get('retention')
  retention() {
    return this.executive.retention();
  }

  /** Per-department headcount, logged hours, projects and on-time delivery over the last 90 days. */
  @Get('departments')
  departments() {
    return this.executive.departments();
  }

  @Get('objectives')
  objectives() {
    return this.executive.objectives();
  }

  @Post('objectives')
  createObjective(@Body() body: unknown, @Ip() ip: string, @Req() req: Request & { adminUser?: string }) {
    const input = parse(objectiveSchema, body);
    // Period ends at the end of that day in India time, the business's reporting zone.
    const periodEnd = new Date(`${input.periodEnd}T23:59:59+05:30`);
    if (Number.isNaN(periodEnd.getTime())) throw new Error('Invalid date');
    return this.executive.createObjective(this.actor(req), ip, { ...input, periodEnd });
  }

  @Post('objectives/:id/archive')
  @HttpCode(200)
  archiveObjective(@Param('id') id: string, @Ip() ip: string, @Req() req: Request & { adminUser?: string }) {
    return this.executive.archiveObjective(this.actor(req), ip, idParam(id));
  }

  @Get('layout')
  layout(@Req() req: Request & { adminUser?: string }) {
    return this.executive.getLayout(this.actor(req));
  }

  @Put('layout')
  saveLayout(@Body() body: unknown, @Ip() ip: string, @Req() req: Request & { adminUser?: string }) {
    return this.executive.saveLayout(this.actor(req), ip, body);
  }
}
