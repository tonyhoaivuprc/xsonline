
import { Region } from './types';

export const DAY_NAMES = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy'
];

export const LOTTERY_SCHEDULE: Record<Region, Record<number, string[]>> = {
  [Region.NORTH]: {
    0: ['Thái Bình'],
    1: ['Hà Nội'],
    2: ['Quảng Ninh'],
    3: ['Bắc Ninh'],
    4: ['Hà Nội'],
    5: ['Hải Phòng'],
    6: ['Nam Định']
  },
  [Region.SOUTH]: {
    1: ['TP.HCM', 'Đồng Tháp', 'Cà Mau'],
    2: ['Bến Tre', 'Vũng Tàu', 'Bạc Liêu'],
    3: ['Đồng Nai', 'Cần Thơ', 'Sóc Trăng'],
    4: ['Tây Ninh', 'An Giang', 'Bình Thuận'],
    5: ['Vĩnh Long', 'Bình Dương', 'Trà Vinh'],
    6: ['TP.HCM', 'Long An', 'Bình Phước', 'Hậu Giang'],
    0: ['Tiền Giang', 'Kiên Giang', 'Đà Lạt']
  },
  [Region.CENTRAL]: {
    1: ['Thừa Thiên Huế', 'Phú Yên'],
    2: ['Đắk Lắk', 'Quảng Nam'],
    3: ['Đà Nẵng', 'Khánh Hòa'],
    4: ['Bình Định', 'Quảng Trị', 'Quảng Bình'],
    5: ['Gia Lai', 'Ninh Thuận'],
    6: ['Đà Nẵng', 'Quảng Ngãi', 'Đắk Nông'],
    0: ['Kon Tum', 'Khánh Hòa']
  }
};

export const PROVINCES = {
  [Region.NORTH]: ['Hà Nội', 'Quảng Ninh', 'Bắc Ninh', 'Hải Phòng', 'Nam Định', 'Thái Bình'],
  [Region.CENTRAL]: ['Đà Nẵng', 'Quảng Nam', 'Quảng Ngãi', 'Kon Tum', 'Gia Lai', 'Đắk Lắk', 'Khánh Hòa', 'Phú Yên', 'Thừa Thiên Huế', 'Bình Định', 'Ninh Thuận', 'Đắk Nông'],
  [Region.SOUTH]: ['TP.HCM', 'Vĩnh Long', 'Bình Dương', 'Trà Vinh', 'Long An', 'Hậu Giang', 'Bình Phước', 'Đà Lạt', 'Kiên Giang', 'Tiền Giang', 'Đồng Tháp', 'Cà Mau', 'Bến Tre', 'Vũng Tàu', 'Bạc Liêu', 'Đồng Nai', 'Cần Thơ', 'Sóc Trăng', 'An Giang', 'Bình Thuận', 'Tây Ninh']
};

export const PRIZE_NAMES = {
  'special': 'Giải Đặc Biệt',
  '1': 'Giải Nhất',
  '2': 'Giải Nhì',
  '3': 'Giải Ba',
  '4': 'Giải Tư',
  '5': 'Giải Năm',
  '6': 'Giải Sáu',
  '7': 'Giải Bảy',
  '8': 'Giải Tám'
};

export const PRIZE_ORDER = ['special', '1', '2', '3', '4', '5', '6', '7', '8'];
