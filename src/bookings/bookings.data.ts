export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'กิตติภพ ใจดี',
    date: '2026-12-10',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'ณัฐธิดา ศรีสุข',
    date: '2026-12-10',
    startHour: 10,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'พีรพัฒน์ วงศ์ใหญ่',
    date: '2026-12-10',
    startHour: 13,
    hours: 3,
  },
  {
    id: 4,
    room: 'R301',
    bookedBy: 'ชลธิชา มณีรัตน์',
    date: '2026-12-11',
    startHour: 8,
    hours: 2,
  },
  {
    id: 5,
    room: 'R402',
    bookedBy: 'ธนากร แสงทอง',
    date: '2026-12-11',
    startHour: 14,
    hours: 2,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'กิตติภพ ใจดี',
    date: '2026-12-12',
    startHour: 11,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'สุภาพร คำแก้ว',
    date: '2026-12-12',
    startHour: 15,
    hours: 1,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'วรพล นาคสุวรรณ',
    date: '2026-12-13',
    startHour: 9,
    hours: 4,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'ณัฐธิดา ศรีสุข',
    date: '2026-12-14',
    startHour: 13,
    hours: 2,
  },
  {
    id: 10,
    room: 'R402',
    bookedBy: 'พีรพัฒน์ วงศ์ใหญ่',
    date: '2026-12-15',
    startHour: 16,
    hours: 2,
  },
];
