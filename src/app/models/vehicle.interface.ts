// Базовий інтерфейс для всіх транспортних засобів (DIP: ми залежатимемо від нього)
export interface IVehicle {
    id: string;
    brand: string;
    model: string;
    pricePerDay: number;
    type: string;
    
    getRentalInfo(): string;
  }
  
  // Вузькоспеціалізований інтерфейс тільки для вантажівок (ISP)
  export interface ICargoCarrier {
    payloadCapacity: number; // вантажопідйомність у тоннах
    getCargoInfo(): string;
  }