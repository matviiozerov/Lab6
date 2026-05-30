import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PriceValidatorService {
  public static validPrice(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value !== null && (isNaN(value) || value <= 0)) {
        return { invalidPrice: true }; // Помилка: ціна менше або дорівнює нулю
      }
      return null; // Валідація пройдена успішно
    };
  }
}