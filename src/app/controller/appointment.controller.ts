import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common"
import { AppointmentService } from "../service/appoiuntment.service"
import { CreateAppointmentDto } from "../dto/appointmentDTO/create-appointment.dto"
import { UpdateAppointmentDto } from "../dto/appointmentDTO/update-appointment.dto"

@Controller('appointments')
export class AppointmentController {
    constructor(private readonly appointmentService: AppointmentService) { }

    @Post()
    create(@Body() data: CreateAppointmentDto) {
        return this.appointmentService.create(data)
    }

    @Get()
    getAll() {
        return this.appointmentService.getAll()
    }

    @Get(':id')
    getById(@Param('id') id: string) {
        return this.appointmentService.getById(+id)
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() data: UpdateAppointmentDto) {
        return this.appointmentService.update(+id, data)
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.appointmentService.delete(+id)
    }
}