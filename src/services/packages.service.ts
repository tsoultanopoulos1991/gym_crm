import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from '../entities/package.entity';
import { CreatePackageDto } from '../dto/create-package.dto';
import { UpdatePackageDto } from '../dto/update-package.dto';

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(Package)
    private packagesRepository: Repository<Package>,
  ) {}

  async create(createPackageDto: CreatePackageDto): Promise<Package> {
    const pkg = this.packagesRepository.create(createPackageDto);
    return await this.packagesRepository.save(pkg);
  }

  async findAll(): Promise<Package[]> {
    return await this.packagesRepository.find({
      relations: ['subscriptions'],
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Package> {
    const pkg = await this.packagesRepository.findOne({
      where: { id },
      relations: ['subscriptions'],
    });

    if (!pkg) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }

    return pkg;
  }

  async update(id: number, updatePackageDto: UpdatePackageDto): Promise<Package> {
    const pkg = await this.findOne(id);
    Object.assign(pkg, updatePackageDto);
    return await this.packagesRepository.save(pkg);
  }

  async remove(id: number): Promise<void> {
    const pkg = await this.findOne(id);
    await this.packagesRepository.remove(pkg);
  }

  async findByCategory(category: string): Promise<Package[]> {
    return await this.packagesRepository.find({
      where: { category: category as any },
      order: { price: 'ASC' },
    });
  }
}
