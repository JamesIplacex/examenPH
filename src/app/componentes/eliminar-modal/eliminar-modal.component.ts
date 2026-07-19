import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';


@Component({
  selector: 'app-eliminar-modal',
  templateUrl: './eliminar-modal.component.html',
  styleUrls: ['./eliminar-modal.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class EliminarModalComponent{

  @Input() titulo: string = '';

  constructor(private modalController: ModalController) {}

  cancelar() {
    this.modalController.dismiss(false);
  }

  eliminar() {
    this.modalController.dismiss(true);
  }

}
