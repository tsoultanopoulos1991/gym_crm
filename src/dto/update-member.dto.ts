import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { MemberStatus } from '../entities/member.entity';

export class UpdateMemberDto {
  @ApiProperty({ description: 'Member full name', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Member phone number', required: false })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({ description: 'Member email address', required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Member status', enum: MemberStatus, required: false })
  @IsEnum(MemberStatus)
  @IsOptional()
  status?: MemberStatus;

  @ApiProperty({ description: 'Membership expiry date (ISO format)', required: false })
  @IsString()
  @IsOptional()
  expiry?: string;

  @ApiProperty({ description: 'Current package name', required: false })
  @IsString()
  @IsOptional()
  package?: string;

  @ApiProperty({ description: 'Member photo URL', required: false })
  @IsString()
  @IsOptional()
  photo_url?: string;

  @ApiProperty({ description: 'Card lost status', required: false })
  @IsBoolean()
  @IsOptional()
  card_lost?: boolean;
}
