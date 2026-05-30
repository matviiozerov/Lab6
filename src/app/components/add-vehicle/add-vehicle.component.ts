import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IVehicle } from '../../models/vehicle.interface';
import { VehicleFactory } from '../../models/vehicle-factory';
import { PriceValidatorService } from '../../services/price-validator.service';
import { StringValidatorService } from '../../services/string-validator.service';

@Component({
  selector: 'app-add-vehicle',
  templateUrl: './add-vehicle.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class AddVehicleComponent {
  vehicleForm: FormGroup;
  
  // Новий синтаксис відправки подій замість @Output() + EventEmitter
  onAdd = output<IVehicle>();
  onCancel = output<void>();

  constructor(private fb: FormBuilder) {
    this.vehicleForm = this.fb.group({
      type: ['Car', Validators.required],
      brand: ['', [Validators.required, StringValidatorService.capitalizeValidator()]],
      model: ['', Validators.required],
      pricePerDay: [0, [Validators.required, PriceValidatorService.validPrice()]],
      payloadCapacity: [0] // Тільки для вантажівок
    });

    // Динамічно додаємо/забираємо обов'язковість поля вантажопідйомності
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
      const newId = Date.now(); // Генеруємо унікальний ID
      
      const newVehicleData = {
        id: newId,
        ...formValue
      };

      const newVehicle = VehicleFactory.createVehicle(newVehicleData);
      this.onAdd.emit(newVehicle);
      this.vehicleForm.reset({ type: 'Car', pricePerDay: 0, payloadCapacity: 0 });
    }
  }
}