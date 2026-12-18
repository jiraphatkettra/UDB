import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';

// Service เก็บตรรกะการจัดการข้อมูล (กรอง, ค้นหา, เพิ่ม, แก้, ลบ) แยกจากชั้นรับคำขอ
@Injectable()
export class EquipmentsService {
  // คัดลอกข้อมูลตั้งต้น 10 รายการมาเก็บในหน่วยความจำ (รีสตาร์ตเซิร์ฟเวอร์จะกลับเป็นชุดเดิม)
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = 11; // รหัสสำหรับรายการใหม่ถัดไป

  // กรองตาม type และ status (ถ้าส่งมา) แล้วตัดแบ่งหน้า (Pagination) คืน data + meta
  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (type) {
      filtered = filtered.filter((item) => item.type === type);
    }
    if (status) {
      filtered = filtered.filter((item) => item.status === status);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  // ค้นหาจากชื่ออุปกรณ์แบบไม่แยกตัวพิมพ์ใหญ่-เล็ก
  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  // หาอุปกรณ์ตาม id ถ้าไม่เจอโยน NotFoundException (คืนรหัส 404)
  findOne(id: number): Equipment {
    const item = this.items.find((e) => e.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  // เพิ่มอุปกรณ์ใหม่โดยรัน id ให้อัตโนมัติ (ระบบเป็นคนกำหนด id เอง)
  create(input: Omit<Equipment, 'id'>): Equipment {
    const equipment: Equipment = { id: this.nextId++, ...input };
    this.items.push(equipment);
    return equipment;
  }

  // แก้ไขเฉพาะฟิลด์ที่ส่งมา (เรียก findOne ก่อนเพื่อตรวจว่ามีรายการอยู่จริง)
  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const equipment = this.findOne(id);
    Object.assign(equipment, changes);
    return equipment;
  }

  // ลบอุปกรณ์ออกจากอาเรย์ (เรียก findOne ก่อน ถ้าไม่เจอจะได้คืน 404 เหมือนกัน)
  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
