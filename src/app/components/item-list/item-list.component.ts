import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../../services/data.service';
import { IVehicle, ICargoCarrier } from '../../models/vehicle.interface';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule] // Імпортуємо необхідні модулі
})
export class ItemListComponent implements OnInit {
  vehicles: IVehicle[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    // Викликаємо сервіс для отримання даних
    this.dataService.getVehicles().subscribe((data) => {
      this.vehicles = data;
    });
  }

  // Метод для перевірки, чи реалізує об'єкт інтерфейс вантажівки (ISP)
  isCargoCarrier(vehicle: any): vehicle is ICargoCarrier {
    return vehicle.getCargoInfo !== undefined;
  }
}