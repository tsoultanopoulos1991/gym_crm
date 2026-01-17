import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Subscription } from './subscription.entity';
import { EntranceLog } from './entrance-log.entity';

export enum MemberStatus {
  ACTIVE = 'active',
  EXPIRING_SOON = 'expiring_soon',
  EXPIRED = 'expired',
}

@Entity('members')
export class Member {
  @ApiProperty({ description: 'Member ID' })
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: number;

  @ApiProperty({ description: 'Member full name' })
  @Column({ type: 'text', nullable: false })
  name: string;

  @ApiProperty({ description: 'Member phone number' })
  @Column({ type: 'text', nullable: false })
  phone: string;

  @ApiProperty({ description: 'Member email address', required: false })
  @Column({ type: 'text', nullable: true })
  email: string;

  @ApiProperty({ description: 'Member status', enum: MemberStatus })
  @Column({
    type: 'text',
    nullable: false,
    default: MemberStatus.EXPIRED,
  })
  status: MemberStatus;

  @ApiProperty({ description: 'Membership expiry date (ISO format)' })
  @Column({ type: 'text', nullable: false })
  expiry: string;

  @ApiProperty({ description: 'Current package name' })
  @Column({ type: 'text', nullable: false })
  package: string;

  @ApiProperty({ description: 'Member photo URL', required: false })
  @Column({ type: 'text', nullable: true })
  photo_url: string;

  @ApiProperty({ description: 'Card lost status' })
  @Column({ type: 'boolean', default: false })
  card_lost: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @OneToMany(() => Subscription, (subscription) => subscription.member)
  subscriptions: Subscription[];

  @OneToMany(() => EntranceLog, (entranceLog) => entranceLog.member)
  entrance_logs: EntranceLog[];
}
