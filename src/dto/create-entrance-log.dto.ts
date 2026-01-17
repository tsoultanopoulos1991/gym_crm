import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsEnum, IsOptional, IsDate } from 'class-validator';
import { Type } from 'class-transformer';
import { ValidationStatus, EntranceType } from '../entities/entrance-log.entity';

export class CreateEntranceLogDto {
  @ApiProperty({ description: 'Member ID', example: 1 })
  @IsNumber()
  member_id: number;

  @ApiProperty({ description: 'Member name at the time of entrance' })
  @IsString()
  member_name: string;

  @ApiProperty({ description: 'Member phone at the time of entrance' })
  @IsString()
  member_phone: string;

  @ApiProperty({ description: 'Member status at the time of entrance' })
  @IsString()
  member_status: string;

  @ApiProperty({ description: 'Validation status', enum: ValidationStatus })
  @IsEnum(ValidationStatus)
  validation_status: ValidationStatus;

  @ApiProperty({ description: 'Validation message' })
  @IsString()
  validation_message: string;

  @ApiProperty({ description: 'Entrance type', enum: EntranceType })
  @IsEnum(EntranceType)
  entrance_type: EntranceType;

  @ApiProperty({ description: 'Entrance timestamp', required: false })
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  timestamp?: Date;

  @ApiProperty({ description: 'Additional notes', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
