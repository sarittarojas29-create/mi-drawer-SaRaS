import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { TareasRoutingModule } from './tareas-routing.module'
import { TareasListaComponent } from './tareas-lista/tareas-lista.component'
import { TareaDetalleComponent } from './tarea-detalle/tarea-detalle.component'

@NgModule({
    imports: [NativeScriptCommonModule, TareasRoutingModule], 
    declarations: [TareasListaComponent, TareaDetalleComponent],
    schemas: [NO_ERRORS_SCHEMA],
})
export class TareasModule {}