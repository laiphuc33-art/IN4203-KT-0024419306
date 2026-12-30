import type { Homestay } from '../types';
import { SCHOOL, distanceKm } from './distance';

// Định dạng tiền Việt Nam
export const money = (n: number) =>
  n.toLocaleString('vi-VN') + ' đ';

// Định dạng khoảng cách
export const kmText = (n: number) =>
  n.toFixed(1).replace('.', ',') + ' km';

// ================================
// 1. PHƯƠNG TIỆN DI CHUYỂN
// ================================

// speed là vận tốc km/h
// rate là chi phí minh họa trên mỗi km

export const vehicles = [
  {
    name: 'Đi bộ',
    speed: 5,
    rate: 0,
  },
  {
    name: 'Xe máy',
    speed: 30,
    rate: 700,
  },
  {
    name: 'Xe ôm',
    speed: 25,
    rate: 5000,
  },
];

// ================================
// 2. TÍNH CHI PHÍ DI CHUYỂN
// ================================

export function estimate(
  home: Homestay,
  mode: number,
  trips: number,
) {
  const vehicle = vehicles[mode];

  // Quãng đường cả đi và về
  const km = distanceKm(SCHOOL, home) * 2 * trips;

  // Tiền di chuyển
  const cost = Math.round(km * vehicle.rate);

  // Thời gian di chuyển
  const minutes = Math.ceil(
    (60 * km) / vehicle.speed,
  );

  return {
    km,
    cost,
    minutes,
    total: home.price + cost,
  };
}

// ================================
// 3. CHẤM ĐIỂM HOMESTAY
// ================================

export function rank(
  homes: Homestay[],
  budget: number,
  radius: number,
  weight: number,
) {
  const rows = homes.map((home) => ({
    home,
    km: distanceKm(SCHOOL, home),
  }));

  // Tìm phòng rẻ nhất
  const cheapest = Math.min(
    ...rows.map((x) => x.home.price),
  );

  // Tìm phòng gần trường nhất
  const nearest = Math.min(
    ...rows.map((x) => x.km),
  );

  return rows
    .filter(
      (x) =>
        x.home.price <= budget &&
        (!radius || x.km <= radius),
    )
    .map(({ home, km }) => {
      // Điểm về giá
      const priceScore = cheapest / home.price;

      // Điểm về khoảng cách
      const nearScore = (1 + nearest) / (1 + km);

      // Tổng điểm phần trăm
      const score = Math.round(
        100 *
          (weight * priceScore +
            (1 - weight) * nearScore),
      );

      return {
        home,
        km,
        score,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score || a.km - b.km,
    );
}

// ================================
// 4. TẠO LỊCH 7 NGÀY
// ================================

export function week(
  id: string,
  now = new Date(),
) {
  const seed = Array.from(id).reduce(
    (n, c) => n + c.charCodeAt(0),
    0,
  );

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + i,
      12,
    );

    const label = [
      d.getDate(),
      d.getMonth() + 1,
      d.getFullYear(),
    ].join('/');

    const serial =
      Date.UTC(
        d.getFullYear(),
        d.getMonth(),
        d.getDate(),
      ) / 86400000;

    return {
      key: id + '|' + label,

      label,

      day:
        i === 0
          ? 'Hôm nay'
          : [
              'CN',
              'T2',
              'T3',
              'T4',
              'T5',
              'T6',
              'T7',
            ][d.getDay()],

      // Giả lập một số ngày hết phòng
      full: (serial + seed) % 4 === 0,
    };
  });
}

// ================================
// 5. LƯU THÔNG TIN NGÀY ĐÃ ĐẶT
// ================================

const bookings = new Set<string>();

export function status(
  date: ReturnType<typeof week>[number],
) {
  if (bookings.has(date.key)) {
    return 'Đã đặt';
  }

  if (date.full) {
    return 'Hết phòng';
  }

  return 'Còn trống';
}

// ================================
// 6. KIỂM TRA ĐẶT TRÙNG
// ================================

export function reserve(
  id: string,
  key: string,
) {
  const date = week(id).find(
    (d) => d.key === key,
  );

  if (!date || status(date) !== 'Còn trống') {
    return false;
  }

  bookings.add(key);

  return true;
}