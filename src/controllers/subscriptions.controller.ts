import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { SubscriptionsService } from '../services/subscriptions.service';
import { CreateSubscriptionDto } from '../dto/create-subscription.dto';
import { Subscription } from '../entities/subscription.entity';

@ApiTags('Subscriptions')
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new subscription' })
  @ApiResponse({ status: 201, description: 'Subscription created successfully', type: Subscription })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createSubscriptionDto: CreateSubscriptionDto): Promise<Subscription> {
    return this.subscriptionsService.create(createSubscriptionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all subscriptions' })
  @ApiResponse({ status: 200, description: 'List of all subscriptions', type: [Subscription] })
  findAll(): Promise<Subscription[]> {
    return this.subscriptionsService.findAll();
  }

  @Get('member/:memberId')
  @ApiOperation({ summary: 'Get all subscriptions for a member' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiResponse({ status: 200, description: 'List of member subscriptions', type: [Subscription] })
  findByMember(@Param('memberId', ParseIntPipe) memberId: number): Promise<Subscription[]> {
    return this.subscriptionsService.findByMember(memberId);
  }

  @Get('member/:memberId/active')
  @ApiOperation({ summary: 'Get active subscriptions for a member' })
  @ApiParam({ name: 'memberId', description: 'Member ID' })
  @ApiResponse({ status: 200, description: 'List of active member subscriptions', type: [Subscription] })
  findActiveByMember(@Param('memberId', ParseIntPipe) memberId: number): Promise<Subscription[]> {
    return this.subscriptionsService.findActiveByMember(memberId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get subscription by ID' })
  @ApiParam({ name: 'id', description: 'Subscription ID' })
  @ApiResponse({ status: 200, description: 'Subscription found', type: Subscription })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Subscription> {
    return this.subscriptionsService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete subscription by ID' })
  @ApiParam({ name: 'id', description: 'Subscription ID' })
  @ApiResponse({ status: 200, description: 'Subscription deleted successfully' })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.subscriptionsService.remove(id);
  }
}
