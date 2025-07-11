import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DoctorModel } from "../model/doctorModel";
import { DoctorController } from "../controller/doctor.controller";
import { DoctorService } from "../service/doctor.service";

@Module({
    imports: [TypeOrmModule.forFeature([DoctorModel])],
    controllers: [DoctorController],
    providers: [DoctorService],
})
export class DoctorModule { }