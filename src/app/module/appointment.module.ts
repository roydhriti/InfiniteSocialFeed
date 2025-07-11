import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppointmentModel } from "../model/appointmentModel";
import { AppointmentController } from "../controller/appointment.controller";
import { AppointmentService } from "../service/appoiuntment.service";
import { DoctorModel } from "../model/doctorModel";

@Module({
    imports: [TypeOrmModule.forFeature([AppointmentModel, DoctorModel])],
    controllers: [AppointmentController],
    providers: [AppointmentService],
})
export class AppointmentModule { }