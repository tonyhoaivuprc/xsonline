
import { Region, LotteryResult } from '../types';

export const generateMockPrizes = (region: Region) => {
  const gen = (count: number, len: number) => Array.from({ length: count }, () => 
    Math.floor(Math.random() * Math.pow(10, len)).toString().padStart(len, '0')
  );

  const prizes: Record<string, string[]> = {
    'special': gen(1, region === Region.NORTH ? 5 : 6),
    '1': gen(1, 5),
    '2': gen(region === Region.NORTH ? 2 : 1, 5),
    '3': gen(region === Region.NORTH ? 6 : 2, 5),
    '4': gen(region === Region.NORTH ? 4 : 7, region === Region.NORTH ? 4 : 5),
    '5': gen(region === Region.NORTH ? 6 : 1, 4),
    '6': gen(3, region === Region.NORTH ? 3 : 4),
    '7': gen(region === Region.NORTH ? 4 : 1, 3),
  };

  if (region !== Region.NORTH) {
    prizes['8'] = gen(1, 2);
  }

  return prizes;
};

// Simulated daily update behavior
export const getLatestResults = (region: Region, date: string): LotteryResult[] => {
  const provinces = region === Region.NORTH ? ['Hà Nội'] : (region === Region.SOUTH ? ['TP.HCM', 'Đồng Tháp'] : ['Đà Nẵng']);
  
  return provinces.map(prov => ({
    id: `${region}-${prov}-${date}`,
    region,
    province: prov,
    date,
    prizes: generateMockPrizes(region)
  }));
};

export const generateSimulatedResult = (region: Region, province: string, dayName: string): LotteryResult => {
  return {
    id: `simulated-${province}-${Date.now()}`,
    region,
    province: province,
    date: `${dayName} - ${new Date().toLocaleDateString('vi-VN')}`,
    prizes: generateMockPrizes(region)
  };
};
