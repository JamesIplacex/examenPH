import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { IonicModule, ModalController } from "@ionic/angular";
import { Publicacion } from "src/app/interfaces/intf-publicacion";
import { PublicacionService } from "src/app/services/serv-publicacion";
import { CardPublicacionComponent } from "src/app/componentes/tarjeta-publicacion/tarjeta-publicacion.component";
import { EliminarModalComponent } from "src/app/componentes/eliminar-modal/eliminar-modal.component";
import { addIcons } from "ionicons";
import { addOutline } from "ionicons/icons";

@Component({
  selector: 'app-publicacion',
  templateUrl: './publicacion.page.html',
  styleUrls: ['./publicacion.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, CardPublicacionComponent]
})
export class PublicacionPage {
  publicaciones: Publicacion[] = [];

  constructor (
    private publicacionService: PublicacionService,
    private modalController: ModalController
  ) {
    addIcons({
      addOutline
    });
  }

  async ionViewWillEnter(): Promise<void>{
    await this.cargarPublicacion();
  }

  async cargarPublicacion(): Promise<void>{
    this.publicaciones = await this.publicacionService.obtenerPublicaciones();

  }

  async confirmarEliminacion(id: number): Promise<void>{
    const publicacion = this.publicaciones.find(p => p.id === id);
    const modal = await this.modalController.create({
      component: EliminarModalComponent,

      componentProps: {
        titulo: publicacion?.titulo
      }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data === true) {
      await this.publicacionService.eiliminarPublicacion(id);
      await this.cargarPublicacion();
    }
  }
}
