import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';
import { PackageCategory } from '../entities/package.entity';

export class UpdatePackageDto {
  @ApiProperty({ description: 'Package name', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Package category', enum: PackageCategory, required: false })
  @IsEnum(PackageCategory)
  @IsOptional()
  category?: PackageCategory;

  @ApiProperty({ description: 'Package duration', required: false })
  @IsString()
  @IsOptional()
  duration?: string;

  @ApiProperty({ description: 'Package price', required: false })
  @IsNumber()
  @IsOptional()
  price?: number;

  @ApiProperty({ description: 'Number of active subscriptions', required: false })
  @IsNumber()
  @IsOptional()
  active?: number;
}
