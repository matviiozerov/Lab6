import { Component, output, inject } from '@angular/core'; // ДОДАНО: inject
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IVehicle } from '../../models/vehicle.interface';
import { VehicleFactory } from '../../models/vehicle-factory';
import { PriceValidatorService } from '../../services/price-validator.service';
import { StringValidatorService } from '../../services/string-validator.service';
import { DataService } from '../../services/data.service'; // ДОДАНО: імпорт сервісу даних

@Component({
  selector: 'app-add-vehicle',
  templateUrl: './add-vehicle.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class AddVehicleComponent {
  vehicleForm: FormGroup;
  
  // ДОДАНО: інжектуємо сервіс, щоб достукатися до категорій
  public dataService = inject(DataService); 
  
  onAdd = output<IVehicle>();
  onCancel = output<void>();

  constructor(private fb: FormBuilder) {
    this.vehicleForm = this.fb.group({
      type: ['', Validators.required], // ЗМІНЕНО: початкове значення тепер порожнє
      brand: ['', [Validators.required, StringValidatorService.capitalizeValidator()]],
      model: ['', Validators.required],
      pricePerDay: [0, [Validators.required, PriceValidatorService.validPrice()]],
      payloadCapacity: [0] 
    });

    this.vehicleForm.get('type')?.valueChanges.subscribe(type => {
      const capacityControl = this.vehicleForm.get('payloadCapacity');
      if (type === 'Truck') {
        capacityControl?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        capacityControl?.clearValidators();
      }
      capacityControl?.updateValueAndValidity();
    });
  }

  submit() {
    if (this.vehicleForm.valid) {
      const formValue = this.vehicleForm.value;
      const newVehicle = VehicleFactory.createVehicle(formValue);
      this.onAdd.emit(newVehicle);
      this.vehicleForm.reset({ type: '', pricePerDay: 0, payloadCapacity: 0 }); // ЗМІНЕНО: скидання до ''
    }
  }
}