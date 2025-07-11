import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientController } from '../controller/patient.controller';
import { PatientService } from '../service/patient.service';
import { PatientModel } from '../model/patient';

@Module({
    imports: [TypeOrmModule.forFeature([PatientModel])],
    controllers: [PatientController],
    providers: [PatientService],
})
export class PatientModule { }
