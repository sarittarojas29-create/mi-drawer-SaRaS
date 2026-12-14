import { Component, OnInit } from '@angular/core'
import { isAndroid } from '@nativescript/core'
import { Tarea, TareasService } from '../tareas.service'

@Component({
    selector: 'ns-tareas-lista',
    templateUrl: './tareas-lista.component.html',
    standalone: false,
})
export class TareasListaComponent implements OnInit{
    tareas: Tarea[] = []
    mensajePlataforma = ''

    constructor(private tareasService: TareasService) {}

    ngOnInit(): void {
        this.tareas = this.tareasService.getTareas()

        if (isAndroid) {
            this.mensajePlataforma = 'Esta app se está ejecutando en Android'
        }
        
        console.log('Se cargó la lista de tareas')
    }
}