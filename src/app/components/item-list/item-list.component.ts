import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../../services/data.service';
import { IVehicle, ICargoCarrier } from '../../models/vehicle.interface';

// 1. ДОДАЙ ЦІ ІМПОРТИ (перевір, чи правильні шляхи до файлів)
import { AddVehicleComponent } from '../add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from '../edit-vehicle/edit-vehicle.component';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
  standalone: true,
  // 2. ДОДАЙ ЇХ У МАСИВ IMPORTS ТУТ:
  imports: [CommonModule, IonicModule, AddVehicleComponent, EditVehicleComponent] 
})
export class ItemListComponent {
  // Твій сигнал
  vehicles = computed(() => this.dataService.vehiclesSignal());
  
  showAddForm = false;
  editingVehicle: IVehicle | null = null;

  constructor(private dataService: DataService) {}

  isCargoCarrier(vehicle: any): vehicle is ICargoCarrier {
    return vehicle.getCargoInfo !== undefined;
  }

  handleAdd(newVehicle: IVehicle) {
    this.dataService.addVehicle(newVehicle);
    this.showAddForm = false;
  }

  handleSaveEdit(updatedVehicle: IVehicle) {
    this.dataService.updateVehicle(updatedVehicle);
    this.editingVehicle = null;
  }

  deleteItem(id: number) {
    this.dataService.deleteVehicle(id);
  }
}