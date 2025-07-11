import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AppointmentModel, DoctorType, TimeSlotDuration } from "../model/appointmentModel";
import { Repository } from "typeorm";
import { DoctorModel } from "../model/doctorModel";
import { format } from "date-fns";


@Injectable()
export class AppointmentService {
    constructor(
        @InjectRepository(AppointmentModel)
        private readonly appointmentModel: Repository<AppointmentModel>,

        @InjectRepository(DoctorModel)
        private readonly doctorModel: Repository<DoctorModel>,
    ) { }

    async create(data: Partial<AppointmentModel>) {
        if (data.type === DoctorType.CLINIC) {
            if (data.timeSlot !== TimeSlotDuration.MINUTES_15) {
                throw new BadRequestException(
                    "Clinic appointments can only have 15-minute time slots."
                )
            }

            if (data.maxPatient !== 1) {
                throw new BadRequestException(
                    "Clinic appointments can only have 1 patient."
                )
            }
        }

        if (!data.date) {
            throw new BadRequestException('Appointment date required')
        }

        if (data.type === DoctorType.CAMP) {
            if (data.maxPatient && data.maxPatient > 20) {
                throw new BadRequestException('Maximum 20 patients are allowed')
            }
        }

        const doctor = await this.doctorModel.findOne({
            where: { id: data.doctorId }
        })

        if (!doctor) {
            throw new BadRequestException('Doctor Not Found')
        }

        const Date = format(data.date, 'yyyy-MM-dd')

        if (doctor.notAvaiable?.includes(Date)) {
            throw new BadRequestException(
                'Doctor not available.Select another date'
            )
        }

        return this.appointmentModel.save(data);
    }

    getAll() {
        return this.appointmentModel.find();
    }

    getById(id: number) {
        return this.appointmentModel.findOneBy({ id });

    }

    update(id: number, data: Partial<AppointmentModel>) {
        return this.appointmentModel.update(id, data)
    }

    delete(id: number) {
        return this.appointmentModel.delete(id)
    }
}