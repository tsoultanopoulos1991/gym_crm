import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { EntranceLog } from '../entities/entrance-log.entity';
import { CreateEntranceLogDto } from '../dto/create-entrance-log.dto';

@Injectable()
export class EntranceLogsService {
  constructor(
    @InjectRepository(EntranceLog)
    private entranceLogsRepository: Repository<EntranceLog>,
  ) {}

  async create(createEntranceLogDto: CreateEntranceLogDto): Promise<EntranceLog> {
    const entranceLog = this.entranceLogsRepository.create(createEntranceLogDto);
    return await this.entranceLogsRepository.save(entranceLog);
  }

  async findAll(limit: number = 100): Promise<EntranceLog[]> {
    return await this.entranceLogsRepository.find({
      relations: ['member'],
      order: { timestamp: 'DESC' },
      take: limit,
    });
  }

  async findOne(id: number): Promise<EntranceLog> {
    const entranceLog = await this.entranceLogsRepository.findOne({
      where: { id },
      relations: ['member'],
    });

    if (!entranceLog) {
      throw new NotFoundException(`Entrance log with ID ${id} not found`);
    }

    return entranceLog;
  }

  async findByMember(memberId: number, limit: number = 50): Promise<EntranceLog[]> {
    return await this.entranceLogsRepository.find({
      where: { member_id: memberId },
      order: { timestamp: 'DESC' },
      take: limit,
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<EntranceLog[]> {
    return await this.entranceLogsRepository.find({
      where: {
        timestamp: Between(startDate, endDate),
      },
      relations: ['member'],
      order: { timestamp: 'DESC' },
    });
  }

  async findToday(): Promise<EntranceLog[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return await this.findByDateRange(today, tomorrow);
  }
}
