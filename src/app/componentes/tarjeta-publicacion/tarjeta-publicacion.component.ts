import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IonicModule } from "@ionic/angular"
import { Publicacion } from "src/app/interfaces/intf-publicacion";
import { FormatoFechaCL } from "src/app/pipes/formatear-fecha";

@Component({
  selector: 'app-tarjeta-publicacion',
  templateUrl: './tarjeta-publicacion.component.html',
  styleUrls: ['./tarjeta-publicacion.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormatoFechaCL]
})

export class CardPublicacionComponent {
  @Input() publicacion!: Publicacion;
  @Output() eliminar = new EventEmitter<number>();

  autorizarEliminar(): void{
    this.eliminar.emit(this.publicacion.id);
  }
}
