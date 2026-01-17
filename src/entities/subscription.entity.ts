import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Member } from './member.entity';
import { Package } from './package.entity';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

@Entity('subscriptions')
export class Subscription {
  @ApiProperty({ description: 'Subscription ID' })
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: number;

  @ApiProperty({ description: 'Member ID' })
  @Column({ type: 'bigint', nullable: false })
  member_id: number;

  @ApiProperty({ description: 'Package ID' })
  @Column({ type: 'bigint', nullable: false })
  package_id: number;

  @ApiProperty({ description: 'Subscription start date' })
  @Column({ type: 'timestamptz', nullable: false })
  start_date: Date;

  @ApiProperty({ description: 'Subscription end date' })
  @Column({ type: 'timestamptz', nullable: false })
  end_date: Date;

  @ApiProperty({ description: 'Subscription status', enum: SubscriptionStatus })
  @Column({
    type: 'text',
    nullable: false,
    default: SubscriptionStatus.ACTIVE,
  })
  status: SubscriptionStatus;

  @ApiProperty({ description: 'Amount paid for subscription' })
  @Column({ type: 'numeric', nullable: false })
  amount_paid: number;

  @ApiProperty({ description: 'Payment date' })
  @Column({ type: 'timestamptz', nullable: true })
  payment_date: Date;

  @ApiProperty({ description: 'Additional notes', required: false })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @ManyToOne(() => Member, (member) => member.subscriptions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'member_id' })
  member: Member;

  @ManyToOne(() => Package, (pkg) => pkg.subscriptions, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'package_id' })
  package: Package;
}
