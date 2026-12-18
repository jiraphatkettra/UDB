import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

// โมดูลหลักของโปรเจกต์ ทำหน้าที่รวมโมดูลทั้ง 3 โจทย์เข้าด้วยกัน
@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'work2-api',
    }),
    // นำเข้าโมดูลของทั้ง 3 ทรัพยากร เพื่อให้ NestJS รู้จักและเปิดเส้นทางให้
    EquipmentsModule, // โจทย์ที่ 1: ระบบยืมอุปกรณ์ (/v1/equipments)
    MenusModule, // โจทย์ที่ 2: ระบบรายการอาหาร (/v1/menus)
    BookingsModule, // โจทย์ที่ 3: ระบบจองห้องประชุม (/v1/bookings)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
