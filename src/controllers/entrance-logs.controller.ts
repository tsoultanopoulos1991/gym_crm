import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { EntranceLogsService } from '../services/entrance-logs.service';
import { CreateEntranceLogDto } from '../dto/create-entrance-log.dto';
import { EntranceLog } from '../entities/entrance-log.entity';

@ApiTags('Entrance Logs')
@Controller('entrance-logs')
export class EntranceLogsController {
  constructor(private readonly entranceLogsService: EntranceLogsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new entrance log entry' })
  @ApiResponse({ status: 201, description: 'Entrance log created successfully', type: EntranceLog })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createEntranceLogDto: CreateEntranceLogDto): Promise<EntranceLog> {
    return this.entranceLogsService.create(createEntranceLogDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all entrance logs' })
  @ApiQuery({ name: 'limit', required: false, description: 'Number of records to return', example: 100 })
  @ApiResponse({ status: 200, description: 'List of entrance logs', type: [EntranceLog] })
  findAll(@Query('limit') limit?: number): Promise<EntranceLog[]> {
    return this.entranceLogsService.findAll(limit ? Number(limit) : 100);
  }

  @Get('today')
  @ApiOperation({ summary: 'Get today\'s entrance logs' })
  @ApiResponse({ status: 200, description: 'List of today\'s entrance logs', type: [EntranceLog] })
  findToday(): Promise<EntranceLog[]> {
    return this.entranceLogsService.findToday();
  }

  @Get('member/:memberId')
  @ApiOperation({ summary: 'Get entrance logs for a specific member' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiQuery({ name: 'limit', required: false, description: 'Number of records to return', example: 50 })
  @ApiResponse({ status: 200, description: 'List of member entrance logs', type: [EntranceLog] })
  findByMember(
    @Param('memberId', ParseIntPipe) memberId: number,
    @Query('limit') limit?: number,
  ): Promise<EntranceLog[]> {
    return this.entranceLogsService.findByMember(memberId, limit ? Number(limit) : 50);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get entrance log by ID' })
  @ApiParam({ name: 'id', description: 'Entrance log ID' })
  @ApiResponse({ status: 200, description: 'Entrance log found', type: EntranceLog })
  @ApiResponse({ status: 404, description: 'Entrance log not found' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<EntranceLog> {
    return this.entranceLogsService.findOne(id);
  }
}
