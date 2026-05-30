import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class StringValidatorService {
  public static capitalizeValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value && typeof value === 'string') {
        const firstChar = value.charAt(0);
        if (firstChar !== firstChar.toUpperCase()) {
          return { notCapitalized: true }; // Помилка: не з великої літери
        }
      }
      return null;
    };
  }
}