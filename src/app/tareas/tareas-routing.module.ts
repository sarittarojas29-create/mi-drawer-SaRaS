import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { TareasListaComponent } from './tareas-lista/tareas-lista.component'
import { TareaDetalleComponent } from './tarea-detalle/tarea-detalle.component'

const routes: Routes = [
    { path: '', component: TareasListaComponent },
    { path: 'detalle/:id', component: TareaDetalleComponent },
]

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule],
})
export class TareasRoutingModule {}