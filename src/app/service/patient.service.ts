
import { Repository } from 'typeorm';
import { PatientModel } from '../model/patient';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PatientService {
    constructor(
        @InjectRepository(PatientModel)
        private readonly patientRepo: Repository<PatientModel>,
    ) { }

    create(data: Partial<PatientModel>) {
        return this.patientRepo.save(data);
    }

    findAll() {
        return this.patientRepo.find();
    }

    findOne(id: number) {
        return this.patientRepo.findOneBy({ id });
    }

    update(id: number, data: Partial<PatientModel>) {
        return this.patientRepo.update(id, data);
    }

    remove(id: number) {
        return this.patientRepo.delete(id);
    }
}
