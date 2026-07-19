import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { IonicModule } from "@ionic/angular";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera"
import { Publicacion } from 'src/app/interfaces/intf-publicacion';

@Component({
  selector: 'app-formulario-publicacion',
  templateUrl: './formulario-publicacion.component.html',
  styleUrls: ['./formulario-publicacion.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class FormularioPublicacionComponent {

  @Output() guardar = new EventEmitter<Publicacion>();

  formularioPublicacion: FormGroup;
  foto: string = '';
  formularioEnviado: boolean = false;

  constructor(private formBuilder: FormBuilder) {

    this.formularioPublicacion = this.formBuilder.group({
      titulo: ['',[
          Validators.required,
          Validators.minLength(5)
        ]],
      descripcion: ['',[
          Validators.required,
          Validators.minLength(20)
        ]]
    });

  }

  async capturaFoto(): Promise<void> {

    try {

      const imagen = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      this.foto = imagen.dataUrl ?? '';

    } catch (error) {

      console.log('No se tomo la fotografia',error);

    }

  }

  enviarFormulario(): void {
    this.formularioEnviado = true;

    if (this.formularioPublicacion.invalid || !this.foto) {
        this.formularioPublicacion.markAllAsTouched();
      return;
      }

    const publicacion: Publicacion = {
      id: 0,
      titulo: this.formularioPublicacion.value.titulo,  
      descripcion: this.formularioPublicacion.value.descripcion,
      fecha: '',
      foto: this.foto
      };

    this.guardar.emit(publicacion);
  }

  limpiarFormulario(): void {
    this.formularioPublicacion.reset();
    this.foto = '';
    this.formularioEnviado = false;   
  }
}