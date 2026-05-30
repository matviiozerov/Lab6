import { FormControl } from '@angular/forms';
import { StringValidatorService } from './string-validator.service';

describe('StringValidatorService', () => {
  
  it('повинен повертати null, якщо слово починається з великої літери', () => {
    const control = new FormControl('Toyota');
    const validator = StringValidatorService.capitalizeValidator();
    const result = validator(control);
    
    expect(result).toBeNull();
  });

  it('повинен повертати помилку {notCapitalized: true}, якщо слово починається з малої літери', () => {
    const control = new FormControl('bmw');
    const validator = StringValidatorService.capitalizeValidator();
    const result = validator(control);
    
    expect(result).toEqual({ notCapitalized: true });
  });

  it('не повинен видавати помилку на порожній рядок (за це має відповідати Validators.required)', () => {
    const control = new FormControl('');
    const validator = StringValidatorService.capitalizeValidator();
    const result = validator(control);
    
    // Якщо поле пусте, наш кастомний валідатор пропускає його, щоб уникнути конфліктів
    expect(result).toBeNull();
  });

});