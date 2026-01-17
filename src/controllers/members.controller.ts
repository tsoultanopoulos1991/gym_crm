import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { MembersService } from '../services/members.service';
import { CreateMemberDto } from '../dto/create-member.dto';
import { UpdateMemberDto } from '../dto/update-member.dto';
import { Member } from '../entities/member.entity';

@ApiTags('Members')
@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new member' })
  @ApiResponse({ status: 201, description: 'Member created successfully', type: Member })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createMemberDto: CreateMemberDto): Promise<Member> {
    return this.membersService.create(createMemberDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all members' })
  @ApiResponse({ status: 200, description: 'List of all members', type: [Member] })
  findAll(): Promise<Member[]> {
    return this.membersService.findAll();
  }

  @Get('expiring-soon')
  @ApiOperation({ summary: 'Get members with expiring memberships' })
  @ApiQuery({ name: 'days', required: false, description: 'Number of days to check ahead', example: 7 })
  @ApiResponse({ status: 200, description: 'List of members expiring soon', type: [Member] })
  findExpiringSoon(@Query('days') days?: number): Promise<Member[]> {
    return this.membersService.findExpiringSoon(days ? Number(days) : 7);
  }

  @Get('phone/:phone')
  @ApiOperation({ summary: 'Find member by phone number' })
  @ApiParam({ name: 'phone', description: 'Member phone number' })
  @ApiResponse({ status: 200, description: 'Member found', type: Member })
  @ApiResponse({ status: 404, description: 'Member not found' })
  findByPhone(@Param('phone') phone: string): Promise<Member> {
    return this.membersService.findByPhone(phone);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get member by ID' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({ status: 200, description: 'Member found', type: Member })
  @ApiResponse({ status: 404, description: 'Member not found' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Member> {
    return this.membersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update member by ID' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({ status: 200, description: 'Member updated successfully', type: Member })
  @ApiResponse({ status: 404, description: 'Member not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMemberDto: UpdateMemberDto,
  ): Promise<Member> {
    return this.membersService.update(id, updateMemberDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete member by ID' })
  @ApiParam({ name: 'id', description: 'Member ID' })
  @ApiResponse({ status: 200, description: 'Member deleted successfully' })
  @ApiResponse({ status: 404, description: 'Member not found' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.membersService.remove(id);
  }
}
