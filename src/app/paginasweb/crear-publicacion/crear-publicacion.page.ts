import { Component, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { IonicModule, ToastController } from "@ionic/angular";
import { PublicacionService } from "src/app/services/serv-publicacion";
import { Publicacion } from "src/app/interfaces/intf-publicacion";
import { FormularioPublicacionComponent } from "src/app/componentes/formulario-publicacion/formulario-publicacion.component";

@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.page.html',
  styleUrls: ['./crear-publicacion.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormularioPublicacionComponent]
})
export class CrearPublicacionPage {

  @ViewChild(FormularioPublicacionComponent)
  formulario!:  FormularioPublicacionComponent;

  constructor(
    private publicacionService: PublicacionService,
    private router: Router,
    private toastController: ToastController
  ){}

  async guardarPublicacion(publicacion: Publicacion): Promise<void>{
    await this.publicacionService.agregarPublicacion(publicacion);

    const toast = await this.toastController.create({
      message: 'La publicacion ha sido guardada correctamente!',
      duration: 2000,
      position: 'middle',
      color: 'success'
    });

    await toast.present();

    this.formulario.limpiarFormulario();

    await this.router.navigate(['/publicacion']);
  }
}
