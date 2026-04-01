import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './enrollment.entity';
import { Student } from '../students/student.entity';
import { Course } from '../courses/course.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment) private enrollmentRepo: Repository<Enrollment>,
    @InjectRepository(Student) private studentRepo: Repository<Student>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
  ) {}

  findAll() {
    return this.enrollmentRepo.find({ relations: ['student', 'course', 'grades'] });
  }

  async findOne(id: number) {
    const enrollment = await this.enrollmentRepo.findOne({
      where: { id },
      relations: ['student', 'course', 'grades'],
    });
    if (!enrollment) throw new NotFoundException(`Enrollment #${id} not found`);
    return enrollment;
  }

  async create(dto: CreateEnrollmentDto) {
    const student = await this.studentRepo.findOne({ where: { id: dto.student_id } });
    if (!student) throw new NotFoundException(`Student #${dto.student_id} not found`);

    const course = await this.courseRepo.findOne({ where: { id: dto.course_id } });
    if (!course) throw new NotFoundException(`Course #${dto.course_id} not found`);

    const enrollment = this.enrollmentRepo.create({ student, course, status: dto.status ?? 'active' });
    return this.enrollmentRepo.save(enrollment);
  }

  async update(id: number, dto: Partial<CreateEnrollmentDto>) {
    await this.findOne(id);
    await this.enrollmentRepo.update(id, { status: dto.status });
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.enrollmentRepo.delete(id);
    return { message: `Enrollment #${id} deleted` };
  }
}