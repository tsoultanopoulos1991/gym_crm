import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member } from '../entities/member.entity';
import { CreateMemberDto } from '../dto/create-member.dto';
import { UpdateMemberDto } from '../dto/update-member.dto';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private membersRepository: Repository<Member>,
  ) {}

  async create(createMemberDto: CreateMemberDto): Promise<Member> {
    const member = this.membersRepository.create(createMemberDto);
    return await this.membersRepository.save(member);
  }

  async findAll(): Promise<Member[]> {
    return await this.membersRepository.find({
      relations: ['subscriptions', 'entrance_logs'],
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Member> {
    const member = await this.membersRepository.findOne({
      where: { id },
      relations: ['subscriptions', 'entrance_logs'],
    });

    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }

    return member;
  }

  async findByPhone(phone: string): Promise<Member> {
    const member = await this.membersRepository.findOne({
      where: { phone },
      relations: ['subscriptions'],
    });

    if (!member) {
      throw new NotFoundException(`Member with phone ${phone} not found`);
    }

    return member;
  }

  async update(id: number, updateMemberDto: UpdateMemberDto): Promise<Member> {
    const member = await this.findOne(id);
    Object.assign(member, updateMemberDto);
    return await this.membersRepository.save(member);
  }

  async remove(id: number): Promise<void> {
    const member = await this.findOne(id);
    await this.membersRepository.remove(member);
  }

  async findExpiringSoon(days: number = 7): Promise<Member[]> {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + days);

    return await this.membersRepository
      .createQueryBuilder('member')
      .where('member.status = :status', { status: 'expiring_soon' })
      .orWhere('member.expiry <= :futureDate', {
        futureDate: futureDate.toISOString().split('T')[0]
      })
      .orderBy('member.expiry', 'ASC')
      .getMany();
  }
}
