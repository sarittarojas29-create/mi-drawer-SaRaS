import { Component, OnInit } from '@angular/core'
import { Tarea, TareasService } from '../tareas.service'

@Component({
    selector: 'ns-tareas-lista',
    templateUrl: './tareas-lista.component.html',
    standalone: false,
})
export class TareasListaComponent implements OnInit{
    tareas: Tarea[] = []

    constructor(private tareasService: TareasService) {}

    ngOnInit(): void {
        this.tareas = this.tareasService.getTareas()
        console.log('Se cargó la lista de tareas')
    }
}