import { Car, Motorcycle, Truck, ElectricScooter } from './vehicles';

describe('Vehicle Models', () => {
  it('Car має повертати правильний рядок getRentalInfo', () => {
    const car = new Car(1, 'Toyota', 'Camry', 1200);
    expect(car.getRentalInfo()).toContain('Легкове авто: Toyota Camry');
    expect(car.getRentalInfo()).toContain('1200 грн/день');
  });

  it('Motorcycle має повертати правильний рядок getRentalInfo', () => {
    const moto = new Motorcycle(2, 'Yamaha', 'MT-07', 800);
    expect(moto.getRentalInfo()).toContain('Мотоцикл: Yamaha MT-07');
  });

  it('Truck має повертати правильну інформацію про оренду та вантаж', () => {
    const truck = new Truck(3, 'Volvo', 'FH16', 3000, 25);
    expect(truck.getRentalInfo()).toContain('Вантажівка: Volvo FH16');
    expect(truck.getCargoInfo()).toBe('Вантажопідйомність: 25 тонн.');
  });

  it('ElectricScooter має повертати правильний рядок getRentalInfo', () => {
    const scooter = new ElectricScooter(4, 'Ninebot', 'Max', 300);
    expect(scooter.getRentalInfo()).toContain('Електросамокат: Ninebot Max');
  });
});