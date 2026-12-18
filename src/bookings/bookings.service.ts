import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';

// Service จัดการข้อมูลการจองห้องประชุมในหน่วยความจำ
@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = 11;

  // กรองตาม room และ date (ถ้าส่งมา) แล้วแบ่งหน้า (Pagination) คืน data + meta
  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    

    if (room) {
      filtered = filtered.filter((item) => item.room === room);
    }
    if (date) {
      filtered = filtered.filter((item) => item.date === date);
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

  // ค้นหาจากชื่อผู้จองแบบไม่แยกตัวพิมพ์ใหญ่-เล็ก
  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(k),
    );
  }

  // หารายการจองตาม id ถ้าไม่เจอโยน NotFoundException (404)
  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบรายการจองรหัส ${id}`);
    }
    return booking;
  }

  // สร้างรายการจองใหม่โดยรัน id ให้อัตโนมัติ
  create(input: Omit<Booking, 'id'>): Booking {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  // แก้ไขเฉพาะฟิลด์ที่ส่งมา (เรียก findOne ก่อนเพื่อให้ตรวจ 404 ในที่เดียว)
  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  // ลบรายการจองออกจากอาเรย์
  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
