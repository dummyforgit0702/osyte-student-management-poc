import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  findAll() {
    return this.studentRepo.find({ relations: ['enrollments'] });
  }

  async findOne(id: number) {
    const student = await this.studentRepo.findOne({ where: { id }, relations: ['enrollments'] });
    if (!student) throw new NotFoundException(`Student #${id} not found`);
    return student;
  }

  create(dto: CreateStudentDto) {
    const student = this.studentRepo.create(dto);
    return this.studentRepo.save(student);
  }

  async update(id: number, dto: Partial<CreateStudentDto>) {
    await this.findOne(id);
    await this.studentRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.studentRepo.delete(id);
    return { message: `Student #${id} deleted` };
  }
}