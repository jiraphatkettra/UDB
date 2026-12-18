import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import type { ZodType } from 'zod';

// Custom Pipe สำหรับตรวจและแปลงข้อมูลขาเข้าด้วย Zod Schema ก่อนส่งเข้า Controller
@Injectable()
export class ZodValidationPipe implements PipeTransform {
  // รับ Schema ที่ต้องการใช้ตรวจเข้ามาตอนสร้าง Pipe
  constructor(private readonly schema: ZodType) { }

  transform(value: unknown) {
    const result = this.schema.safeParse(value);

    // ถ้าข้อมูลไม่ผ่านกฎ จัดรูป Error ให้มี field และ message แล้วคืนรหัส 400
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : 'body',
        message: issue.message,
      }));

      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors,
      });
    }

    return result.data;
  }
}
