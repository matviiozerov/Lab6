import { FormControl } from '@angular/forms';
import { PriceValidatorService } from './price-validator.service';

describe('PriceValidatorService', () => {
  
  it('повинен повертати null, якщо ціна більша за 0 (валідна)', () => {
    const control = new FormControl(150); // Перевіряємо нормальну ціну
    const validator = PriceValidatorService.validPrice();
    const result = validator(control);
    
    // null означає, що помилок немає і валідація пройдена успішно
    expect(result).toBeNull(); 
  });

  it('повинен повертати помилку {invalidPrice: true}, якщо ціна дорівнює 0', () => {
    const control = new FormControl(0);
    const validator = PriceValidatorService.validPrice();
    const result = validator(control);
    
    // Перевіряємо, чи повернулась правильна помилка
    expect(result).toEqual({ invalidPrice: true });
  });

  it('повинен повертати помилку {invalidPrice: true}, якщо ціна від\'ємна', () => {
    const control = new FormControl(-50);
    const validator = PriceValidatorService.validPrice();
    const result = validator(control);
    
    expect(result).toEqual({ invalidPrice: true });
  });

});