import { z } from 'zod';

// กำหนดรายการค่าที่อนุญาต (Enum) สำหรับประเภทและสถานะอุปกรณ์
export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

// โครงสร้างพื้นฐานของอุปกรณ์ (ใช้ร่วมกันทั้งตอน POST และ PATCH)
const BaseEquipmentSchema = z.object({
  // ข้อความ ตัดช่องว่างหัวท้าย ความยาว 1-120 อักขระ
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่ออุปกรณ์')
    .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  // จำนวนเต็ม 0 ถึง 5,000 บาทต่อวัน
  pricePerDay: z
    .number()
    .int('pricePerDay ต้องเป็นจำนวนเต็ม')
    .min(0, 'pricePerDay ต้องตั้งแต่ 0 ขึ้นไป')
    .max(5000, 'pricePerDay ต้องไม่เกิน 5000'),
  // ปี พ.ศ. จำนวนเต็ม 2550 ถึง 2569
  year: z
    .number()
    .int('year ต้องเป็นจำนวนเต็ม')
    .min(2550, 'year ต้องตั้งแต่ 2550 ขึ้นไป')
    .max(2569, 'year ต้องไม่เกิน 2569'),
});

// Schema สำหรับ POST: ตัดคีย์ส่วนเกินทิ้งอัตโนมัติ (กัน Mass Assignment เช่น แอบส่ง id)
// และเพิ่มกฎข้ามฟิลด์ (.refine) ห้ามตั้งราคาเช่าให้อุปกรณ์ที่กำลังซ่อม (repair)
export const CreateEquipmentSchema = BaseEquipmentSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  {
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
);

// Schema สำหรับ PATCH:
// - .partial() ทำให้ส่งมาแก้เฉพาะบางฟิลด์ได้
// - .strict() ดีด 400 ทันทีถ้ามีคีย์แปลกปลอม (เช่น แอบส่ง id)
// - .refine() แรก กันการส่งอ็อบเจกต์ว่าง {}
// - .refine() สอง ตรวจกฎ repair ต้อง pricePerDay === 0 เมื่อส่งมาพร้อมกัน
export const UpdateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(
        data.status === 'repair' &&
        data.pricePerDay !== undefined &&
        data.pricePerDay !== 0
      ),
    {
      message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
      path: ['pricePerDay'],
    },
  );

// Schema สำหรับ Query String ของ GET /v1/equipments
// ใช้ z.coerce.number() แปลง string จาก URL เป็นตัวเลข พร้อมกำหนดค่าเริ่มต้น
export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

// Schema สำหรับคำค้นหา GET /v1/equipments/search?q=... (ห้ามว่าง)
export const SearchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

// สกัด Type อัตโนมัติจาก Schema (Single Source of Truth ไม่ต้องเขียนไฟล์ dto แยก)
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
