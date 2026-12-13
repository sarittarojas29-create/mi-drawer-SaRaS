import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { Tarea, TareasService } from '../tareas.service'

@Component({
    selector: 'ns-tarea-detalle',
    templateUrl: './tarea-detalle.component.html',
    standalone: false,
})
export class TareaDetalleComponent implements OnInit {
    tarea?: Tarea

    constructor(
        private route: ActivatedRoute,
        private tareasService: TareasService,
    ) {}

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'))
        this.tarea = this.tareasService.getTarea(id)
    }
}