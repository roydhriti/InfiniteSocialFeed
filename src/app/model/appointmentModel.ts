import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum DoctorType {
    CLINIC = 'clinic',
    CAMP = 'camp',
}

export enum TimeSlotDuration {
    MINUTES_15 = '15m',
    MINUTES_30 = '30m',
    HOUR_1 = '1h',
}

@Entity()
export class AppointmentModel {
    @PrimaryGeneratedColumn()
    id?: number;

    @Column()
    doctorId?: number;

    @Column()
    patientId?: number;

    @Column({
        type: 'enum',
        enum: DoctorType,
        default: DoctorType.CLINIC,
    })
    type?: DoctorType;

    @Column()
    date?: Date;

    @Column()
    maxPatient?: number;

    @Column({
        type: 'enum',
        enum: TimeSlotDuration,
        default: TimeSlotDuration.MINUTES_15,
    })
    timeSlot?: TimeSlotDuration;

    @CreateDateColumn()
    createdAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;
}