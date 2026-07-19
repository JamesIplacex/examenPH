import { Injectable } from "@angular/core";
import { Preferences } from "@capacitor/preferences";
import { Publicacion } from "../interfaces/intf-publicacion";

@Injectable({
    providedIn: 'root'
})

export class PublicacionService{
    private readonly CLAVE_PUBLICACIONES = 'publicaciones';
    private publicaciones: Publicacion[] = [];

    constructor() {}

    async cargarPublicaciones(): Promise<Publicacion[]>{
        const resultado = await Preferences.get({
            key: this.CLAVE_PUBLICACIONES
        });
        if (resultado.value){
            this.publicaciones = JSON.parse(resultado.value);
        } else{
            this.publicaciones = [];
        }
        return [...this.publicaciones]
    }

    async obtenerPublicaciones(): Promise<Publicacion[]>{
        await this.cargarPublicaciones();
        return [...this.publicaciones];
    }

    async agregarPublicacion(publicacion: Publicacion): Promise<void>{

        await this.cargarPublicaciones();

        const crearPublicacion: Publicacion ={
            id: Date.now(),
            titulo: publicacion.titulo.trim(),
            descripcion: publicacion.descripcion.trim(),
            fecha: new Date().toISOString(),
            foto: publicacion.foto
        };

        this.publicaciones.push(crearPublicacion);

        await this.guardarPublicacion();
    }

    async eiliminarPublicacion(id: number): Promise<void>{
        await this.cargarPublicaciones();

        this.publicaciones = this.publicaciones.filter(
            publicacion => publicacion.id !== id
        );

        await this.guardarPublicacion();
    }

    private async guardarPublicacion(): Promise<void>{
        await Preferences.set({
            key: this.CLAVE_PUBLICACIONES,
            value: JSON.stringify(this.publicaciones)
        })
    }
}


