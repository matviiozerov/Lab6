import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../../services/data.service';
import { IVehicle, ICargoCarrier } from '../../models/vehicle.interface';
import { AddVehicleComponent } from '../add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from '../edit-vehicle/edit-vehicle.component';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { combineLatest, map } from 'rxjs';
import { ModalController } from '@ionic/angular';
import { ManageCategoriesComponent } from '../manage-categories/manage-categories.component';
import { CarTypePipe } from '../../pipes/car-type-pipe';
import { CartModalComponent } from '../cart-modal/cart-modal.component';
import { RentalCartService } from '../../services/rental-cart.service';
import { addIcons } from 'ionicons';
import { cart, addCircle, trash } from 'ionicons/icons'

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, AddVehicleComponent, EditVehicleComponent, CarTypePipe]
})
export class ItemListComponent {
  showAddForm = false;
  editingVehicle: IVehicle | null = null;

  private vehicles$ = toObservable(this.dataService.vehiclesSignal);
  
  // Комбінуємо дані + категорії + рядок пошуку
  private filtered$ = combineLatest([
    this.vehicles$,
    this.dataService.selectedCategories$,
    this.dataService.searchTerm$
  ]).pipe(
    map(([vehicles, categories, searchTerm]) => {
      return vehicles.filter(v => {
        // Умова 1: Фільтр за декількома категоріями
        // Якщо масив порожній, показуємо всі. Інакше перевіряємо, чи є тип у масиві.
        const matchesCategory = categories.length === 0 || categories.includes(v.type);

        // Умова 2: Фільтр за іншими значеннями (бренд або модель)
        const term = searchTerm.toLowerCase().trim();
        const matchesSearch = term === '' || 
                              v.brand.toLowerCase().includes(term) || 
                              v.model.toLowerCase().includes(term);

        // Товар має відповідати обом умовам одночасно
        return matchesCategory && matchesSearch;
      });
    })
  );

  public cartService = inject(RentalCartService);
  private modalCtrl = inject(ModalController);

  constructor(public dataService: DataService) {
    addIcons({ cart, addCircle, trash });
  }


  async openCart() {
    const modal = await this.modalCtrl.create({
      component: CartModalComponent
    });
    await modal.present();
  }

  async openManageCategories() {
    const modal = await this.modalCtrl.create({
      component: ManageCategoriesComponent
    });
    await modal.present();
  }

  filteredVehicles = toSignal(this.filtered$, { initialValue: [] });

  get currentCategories() {
    return this.dataService.selectedCategories$.getValue();
  }


  isCargoCarrier(vehicle: any): vehicle is ICargoCarrier {
    return vehicle.getCargoInfo !== undefined;
  }

  // Обробка зміни кількох категорій
  onCategoriesChange(event: any) {
    this.dataService.setCategories(event.detail.value);
  }

  // Обробка введення тексту в пошук
  onSearchChange(event: any) {
    // event.target.value містить введений текст
    this.dataService.setSearchTerm(event.target.value || '');
  }

  handleAdd(newVehicle: IVehicle) {
    this.dataService.addVehicle(newVehicle);
    this.showAddForm = false;
  }

  handleSaveEdit(updatedVehicle: IVehicle) {
    this.dataService.updateVehicle(updatedVehicle);
    this.editingVehicle = null;
  }

  deleteItem(id: string) { // Було: deleteItem(id: number)
    this.dataService.deleteVehicle(id);
  }
}
