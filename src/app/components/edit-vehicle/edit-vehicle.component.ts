import { Component, input, output, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IVehicle } from '../../models/vehicle.interface';
import { VehicleFactory } from '../../models/vehicle-factory';

@Component({
  selector: 'app-edit-vehicle',
  templateUrl: './edit-vehicle.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class EditVehicleComponent implements OnInit {
  // Новий синтаксис Input через Signals!
  vehicle = input.required<IVehicle>();
  
  onSave = output<IVehicle>();
  onCancel = output<void>();

  editForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    // Використовуємо effect для оновлення форми, коли вхідний сигнал змінюється
    effect(() => {
      const v = this.vehicle();
      if (this.editForm && v) {
        this.editForm.patchValue({
          brand: v.brand,
          model: v.model,
          pricePerDay: v.pricePerDay,
          payloadCapacity: (v as any).payloadCapacity || 0
        });
      }
    });
  }

  ngOnInit() {
    const v = this.vehicle();
    this.editForm = this.fb.group({
      brand: [v.brand, Validators.required],
      model: [v.model, Validators.required],
      pricePerDay: [v.pricePerDay, [Validators.required, Validators.min(1)]],
      payloadCapacity: [(v as any).payloadCapacity || 0]
    });
  }

  submit() {
    if (this.editForm.valid) {
      const updatedData = {
        id: this.vehicle().id,
        type: this.vehicle().type,
        ...this.editForm.value
      };
      
      this.onSave.emit(VehicleFactory.createVehicle(updatedData));
    }
  }
}