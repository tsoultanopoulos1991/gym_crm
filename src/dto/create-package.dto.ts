import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';
import { PackageCategory } from '../entities/package.entity';

export class CreatePackageDto {
  @ApiProperty({ description: 'Package name', example: 'Monthly Premium' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Package category', enum: PackageCategory, example: PackageCategory.SUBSCRIPTION })
  @IsEnum(PackageCategory)
  category: PackageCategory;

  @ApiProperty({ description: 'Package duration', example: '1 month' })
  @IsString()
  duration: string;

  @ApiProperty({ description: 'Package price', example: 50.00 })
  @IsNumber()
  price: number;

  @ApiProperty({ description: 'Number of active subscriptions', required: false, default: 0 })
  @IsNumber()
  @IsOptional()
  active?: number;
}
