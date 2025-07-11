import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DoctorModel } from "../model/doctorModel";
import { Repository } from "typeorm";

@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(DoctorModel)
        private readonly doctorRepo: Repository<DoctorModel>,
    ) { }

    create(data: Partial<DoctorModel>) {
        return this.doctorRepo.save(data);
    }

    getAll() {
        return this.doctorRepo.find();
    }

    getById(id: number) {
        return this.doctorRepo.findOneBy({ id });
    }

    update(id: number, data: Partial<DoctorModel>) {
        return this.doctorRepo.update(id, data);
    }

    delete(id: number) {
        return this.doctorRepo.delete(id)
    }
}