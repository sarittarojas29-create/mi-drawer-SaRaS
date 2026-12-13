import { Injectable } from '@angular/core'

export interface Tarea {
    id: number
    titulo: string
    completada: boolean
}

@Injectable({
    providedIn: 'root',
})
export class TareasService {
    private tareas: Tarea[] = [
        { id: 1, titulo: 'Estudiar Angular', completada: false },
        { id: 2, titulo: 'Entregar la evaluación del módulo 1', completada: false },
        { id: 3, titulo: 'Subir el proyecto a GitHub', completada: false},
        { id: 4, titulo: 'Practicar con el emulador', completada: true},
    ]

    getTareas(): Tarea[] {
        return this.tareas
    }

    getTarea(id: number): Tarea | undefined {
        return this.tareas.find((t) => t.id === id)
    }
}