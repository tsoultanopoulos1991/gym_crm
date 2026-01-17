import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from '../entities/subscription.entity';
import { CreateSubscriptionDto } from '../dto/create-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private subscriptionsRepository: Repository<Subscription>,
  ) {}

  async create(createSubscriptionDto: CreateSubscriptionDto): Promise<Subscription> {
    const subscription = this.subscriptionsRepository.create(createSubscriptionDto);
    return await this.subscriptionsRepository.save(subscription);
  }

  async findAll(): Promise<Subscription[]> {
    return await this.subscriptionsRepository.find({
      relations: ['member', 'package'],
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Subscription> {
    const subscription = await this.subscriptionsRepository.findOne({
      where: { id },
      relations: ['member', 'package'],
    });

    if (!subscription) {
      throw new NotFoundException(`Subscription with ID ${id} not found`);
    }

    return subscription;
  }

  async findByMember(memberId: number): Promise<Subscription[]> {
    return await this.subscriptionsRepository.find({
      where: { member_id: memberId },
      relations: ['package'],
      order: { created_at: 'DESC' },
    });
  }

  async findActiveByMember(memberId: number): Promise<Subscription[]> {
    return await this.subscriptionsRepository.find({
      where: {
        member_id: memberId,
        status: 'active' as any,
      },
      relations: ['package'],
      order: { end_date: 'DESC' },
    });
  }

  async remove(id: number): Promise<void> {
    const subscription = await this.findOne(id);
    await this.subscriptionsRepository.remove(subscription);
  }
}
