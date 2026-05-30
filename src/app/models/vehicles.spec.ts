import { Car, Motorcycle, Truck, ElectricScooter } from './vehicles';

describe('Моделі транспорту (Vehicles)', () => {
  
  it('Car: повинен створюватися та повертати правильну інформацію', () => {
    const car = new Car('1', 'Toyota', 'Camry', 1000);
    expect(car.type).toBe('Car');
    expect(car.brand).toBe('Toyota');
    expect(car.getRentalInfo()).toContain('Легкове авто: Toyota Camry');
    expect(car.getRentalInfo()).toContain('1000 грн/день');
  });

  it('Motorcycle: повинен створюватися та повертати правильну інформацію', () => {
    const moto = new Motorcycle('2', 'Yamaha', 'R1', 800);
    expect(moto.type).toBe('Motorcycle');
    expect(moto.getRentalInfo()).toContain('Мотоцикл: Yamaha R1');
  });

  it('Truck: повинен створюватися та повертати інформацію про оренду і вантаж', () => {
    const truck = new Truck('3', 'Volvo', 'FH16', 3000, 20);
    expect(truck.type).toBe('Truck');
    expect(truck.getRentalInfo()).toContain('Вантажівка: Volvo FH16');
    expect(truck.getCargoInfo()).toContain('Вантажопідйомність: 20 тонн');
  });

  it('ElectricScooter: повинен створюватися та повертати правильну інформацію', () => {
    const scooter = new ElectricScooter('4', 'Xiaomi', 'Pro 2', 400);
    expect(scooter.type).toBe('ElectricScooter');
    expect(scooter.getRentalInfo()).toContain('Електросамокат: Xiaomi Pro 2');
  });

});