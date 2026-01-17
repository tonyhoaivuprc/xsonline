
export enum Region {
  NORTH = 'XSMB',
  CENTRAL = 'XSMT',
  SOUTH = 'XSMN'
}

export interface LotteryResult {
  id: string;
  region: Region;
  province: string;
  date: string;
  prizes: {
    [key: string]: string[];
  };
}

export interface Advertisement {
  id: string;
  imageUrl: string;
  link: string;
  position: 'top' | 'sidebar' | 'bottom';
  active: boolean;
}

export interface Prediction {
  date: string;
  region: Region;
  numbers: string[];
  analysis: string;
}
