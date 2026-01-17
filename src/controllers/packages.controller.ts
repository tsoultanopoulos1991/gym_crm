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
import { PackagesService } from '../services/packages.service';
import { CreatePackageDto } from '../dto/create-package.dto';
import { UpdatePackageDto } from '../dto/update-package.dto';
import { Package } from '../entities/package.entity';

@ApiTags('Packages')
@Controller('packages')
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new package' })
  @ApiResponse({ status: 201, description: 'Package created successfully', type: Package })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createPackageDto: CreatePackageDto): Promise<Package> {
    return this.packagesService.create(createPackageDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all packages' })
  @ApiResponse({ status: 200, description: 'List of all packages', type: [Package] })
  findAll(): Promise<Package[]> {
    return this.packagesService.findAll();
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get packages by category' })
  @ApiParam({ name: 'category', description: 'Package category', enum: ['subscription', 'hourly', 'kids'] })
  @ApiResponse({ status: 200, description: 'List of packages in category', type: [Package] })
  findByCategory(@Param('category') category: string): Promise<Package[]> {
    return this.packagesService.findByCategory(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get package by ID' })
  @ApiParam({ name: 'id', description: 'Package ID' })
  @ApiResponse({ status: 200, description: 'Package found', type: Package })
  @ApiResponse({ status: 404, description: 'Package not found' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Package> {
    return this.packagesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update package by ID' })
  @ApiParam({ name: 'id', description: 'Package ID' })
  @ApiResponse({ status: 200, description: 'Package updated successfully', type: Package })
  @ApiResponse({ status: 404, description: 'Package not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePackageDto: UpdatePackageDto,
  ): Promise<Package> {
    return this.packagesService.update(id, updatePackageDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete package by ID' })
  @ApiParam({ name: 'id', description: 'Package ID' })
  @ApiResponse({ status: 200, description: 'Package deleted successfully' })
  @ApiResponse({ status: 404, description: 'Package not found' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.packagesService.remove(id);
  }
}
