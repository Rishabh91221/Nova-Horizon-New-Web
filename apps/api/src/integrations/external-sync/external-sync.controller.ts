import { Body, Controller, Get, Ip, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { z } from 'zod';
import { AdminGuard } from '../../auth/admin.guard';
import { parse } from '../../common/validate';
import { ExternalSyncService } from './external-sync.service';

/** Admin view and controls for the external CRM and project-tool sync. Setting values are never returned. */
@Controller('admin/external-sync')
@UseGuards(AdminGuard)
export class ExternalSyncController {
  constructor(private readonly sync: ExternalSyncService) {}

  private actor(req: Request & { adminUser?: string }) {
    return req.adminUser as string;
  }

  @Get('status')
  status() {
    return this.sync.status();
  }

  @Put(':provider/target')
  setTarget(@Param('provider') provider: string, @Body() body: unknown, @Ip() ip: string, @Req() req: Request & { adminUser?: string }) {
    const input = parse(z.object({ target: z.string().min(1).max(64) }), body);
    return this.sync.setTarget(provider, input.target, this.actor(req), ip);
  }

  @Post(':provider/run')
  run(@Param('provider') provider: string) {
    return this.sync.runNow(provider);
  }
}
