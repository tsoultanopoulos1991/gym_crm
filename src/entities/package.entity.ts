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

export enum PackageCategory {
  SUBSCRIPTION = 'subscription',
  HOURLY = 'hourly',
  KIDS = 'kids',
}

@Entity('packages')
export class Package {
  @ApiProperty({ description: 'Package ID' })
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: number;

  @ApiProperty({ description: 'Package name' })
  @Column({ type: 'text', nullable: false })
  name: string;

  @ApiProperty({ description: 'Package category', enum: PackageCategory })
  @Column({
    type: 'text',
    nullable: false,
  })
  category: PackageCategory;

  @ApiProperty({ description: 'Package duration (e.g., "1 month", "3 months")' })
  @Column({ type: 'text', nullable: false })
  duration: string;

  @ApiProperty({ description: 'Package price' })
  @Column({ type: 'numeric', nullable: false })
  price: number;

  @ApiProperty({ description: 'Number of active subscriptions' })
  @Column({ type: 'integer', default: 0 })
  active: number;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @OneToMany(() => Subscription, (subscription) => subscription.package)
  subscriptions: Subscription[];
}
