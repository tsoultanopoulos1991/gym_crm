import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsDate, IsEnum, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { SubscriptionStatus } from '../entities/subscription.entity';

export class CreateSubscriptionDto {
  @ApiProperty({ description: 'Member ID', example: 1 })
  @IsNumber()
  member_id: number;

  @ApiProperty({ description: 'Package ID', example: 1 })
  @IsNumber()
  package_id: number;

  @ApiProperty({ description: 'Subscription start date', example: '2026-01-01T00:00:00Z' })
  @Type(() => Date)
  @IsDate()
  start_date: Date;

  @ApiProperty({ description: 'Subscription end date', example: '2026-02-01T00:00:00Z' })
  @Type(() => Date)
  @IsDate()
  end_date: Date;

  @ApiProperty({ description: 'Subscription status', enum: SubscriptionStatus, default: SubscriptionStatus.ACTIVE })
  @IsEnum(SubscriptionStatus)
  @IsOptional()
  status?: SubscriptionStatus;

  @ApiProperty({ description: 'Amount paid for subscription', example: 50.00 })
  @IsNumber()
  amount_paid: number;

  @ApiProperty({ description: 'Payment date', required: false })
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  payment_date?: Date;

  @ApiProperty({ description: 'Additional notes', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
