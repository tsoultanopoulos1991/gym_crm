import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntranceLog } from '../entities/entrance-log.entity';
import { EntranceLogsController } from '../controllers/entrance-logs.controller';
import { EntranceLogsService } from '../services/entrance-logs.service';

@Module({
  imports: [TypeOrmModule.forFeature([EntranceLog])],
  controllers: [EntranceLogsController],
  providers: [EntranceLogsService],
  exports: [EntranceLogsService],
})
export class EntranceLogsModule {}
