import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { MemberStatus } from '../entities/member.entity';

export class CreateMemberDto {
  @ApiProperty({ description: 'Member full name', example: 'Γιώργος Παπαδόπουλος' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Member phone number', example: '6912345678' })
  @IsString()
  phone: string;

  @ApiProperty({ description: 'Member email address', required: false, example: 'giorgos@example.com' })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Member status', enum: MemberStatus, default: MemberStatus.EXPIRED })
  @IsEnum(MemberStatus)
  @IsOptional()
  status?: MemberStatus;

  @ApiProperty({ description: 'Membership expiry date (ISO format)', example: '2026-06-30' })
  @IsString()
  expiry: string;

  @ApiProperty({ description: 'Current package name', example: 'Monthly Premium' })
  @IsString()
  package: string;

  @ApiProperty({ description: 'Member photo URL', required: false })
  @IsString()
  @IsOptional()
  photo_url?: string;

  @ApiProperty({ description: 'Card lost status', required: false, default: false })
  @IsBoolean()
  @IsOptional()
  card_lost?: boolean;
}
