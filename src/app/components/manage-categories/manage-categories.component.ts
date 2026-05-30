import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { DataService, ICategory } from '../../services/data.service';

@Component({
  selector: 'app-manage-categories',
  templateUrl: './manage-categories.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]
})
export class ManageCategoriesComponent {
  dataService = inject(DataService);
  private modalCtrl = inject(ModalController);

  newCategoryName = '';
  newCategoryValue = '';
  editingCategoryId: string | null = null;

  dismiss() {
    this.modalCtrl.dismiss();
  }

  async addCategory() {
    if (this.newCategoryName.trim() && this.newCategoryValue.trim()) {
      await this.dataService.addCategory({
        name: this.newCategoryName.trim(),
        value: this.newCategoryValue.trim()
      });
      this.newCategoryName = '';
      this.newCategoryValue = '';
    }
  }

  async updateCategory(category: ICategory) {
    if (category.name.trim() && category.value.trim()) {
      await this.dataService.updateCategory(category);
      this.editingCategoryId = null;
    }
  }

  async deleteCategory(id: string, value: string) {
    // Виклик методу каскадного видалення, який ми додали раніше
    await this.dataService.deleteCategory(id, value);
  }
}