import { Pipe, PipeTransform } from "@angular/core";
import { DatePipe } from "@angular/common";

@Pipe({
    name: 'formatoFecha',
    standalone: true
})

export class FormatoFechaCL implements PipeTransform {
    transform(fecha: string): string {
        const fechaPipe = new DatePipe('es-CL');
        
        return fechaPipe.transform(fecha, 'dd-MM-yyyy') ?? '';
    }
}
