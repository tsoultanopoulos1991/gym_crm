import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Member } from './member.entity';

export enum ValidationStatus {
  VALID = 'valid',
  INVALID = 'invalid',
  EXPIRING_SOON = 'expiring_soon',
}

export enum EntranceType {
  QR_SCAN = 'qr_scan',
  MANUAL = 'manual',
}

@Entity('entrance_logs')
@Index(['member_id'])
@Index(['validation_status'])
@Index(['timestamp'])
export class EntranceLog {
  @ApiProperty({ description: 'Entrance log ID' })
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: number;

  @ApiProperty({ description: 'Member ID' })
  @Column({ type: 'bigint', nullable: false })
  member_id: number;

  @ApiProperty({ description: 'Member name at the time of entrance' })
  @Column({ type: 'text', nullable: false })
  member_name: string;

  @ApiProperty({ description: 'Member phone at the time of entrance' })
  @Column({ type: 'text', nullable: false })
  member_phone: string;

  @ApiProperty({ description: 'Member status at the time of entrance' })
  @Column({ type: 'text', nullable: false })
  member_status: string;

  @ApiProperty({ description: 'Validation status', enum: ValidationStatus })
  @Column({
    type: 'text',
    nullable: false,
  })
  validation_status: ValidationStatus;

  @ApiProperty({ description: 'Validation message' })
  @Column({ type: 'text', nullable: false })
  validation_message: string;

  @ApiProperty({ description: 'Entrance type', enum: EntranceType })
  @Column({
    type: 'text',
    nullable: false,
  })
  entrance_type: EntranceType;

  @ApiProperty({ description: 'Entrance timestamp' })
  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

  @ApiProperty({ description: 'Additional notes', required: false })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ManyToOne(() => Member, (member) => member.entrance_logs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'member_id' })
  member: Member;
}
