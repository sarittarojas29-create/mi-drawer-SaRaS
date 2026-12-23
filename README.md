# Módulo 1 · App con menú lateral y módulo de tareas

Proyecto del **Módulo 1** del curso de desarrollo de apps móviles multiplataforma con **NativeScript y Angular**. Es la base sobre la que se construyeron los módulos 2, 3 y 4.

- **Autora:** Saray (GitHub: `sarittarojas29-create`)
- **Repositorio:** https://github.com/sarittarojas29-create/mi-drawer-SaRaS
- **Siguiente módulo:** [mi-drawer-modulo2](https://github.com/sarittarojas29-create/mi-drawer-modulo2)

## Descripción

Aplicación para Android creada a partir de la plantilla **`drawer-navigation-ng`** de NativeScript, que trae un menú lateral (*side drawer*) con varias pantallas. Sobre esa plantilla se agregó:

- Mensajes de depuración en la pantalla **Home** (`console.log` y `console.dir`) para practicar el uso de la consola.
- Un módulo propio de **Tareas** con su servicio (`TareasService`), un listado y una pantalla de **detalle** que recibe el identificador de la tarea por parámetro de ruta.

## Qué incluye

| Pieza | Para qué sirve | Dónde está |
|---|---|---|
| Menú lateral con navegación | Cambiar entre pantallas | `src/app/app.component.html`, `src/app/app-routing.module.ts` |
| Pantalla Home con registros en consola | Practicar `console.log` y `console.dir` | `src/app/home/home.component.ts` |
| Módulo Tareas | Listado de tareas | `src/app/tareas/` |
| Servicio de tareas | Guardar y entregar los datos | `src/app/tareas.service.ts` |
| Detalle de tarea | Mostrar título y estado leyendo el `id` de la ruta | `src/app/tareas/` (`TareaDetalleComponent`) |

## Tecnologías

NativeScript con Angular (plantilla `drawer-navigation-ng`), TypeScript, Android Studio (emulador), Node.js con npm, Git y GitHub.

## Requisitos previos

1. **Node.js** (en este proyecto se administra con `nvm` en Windows).
2. **NativeScript CLI:** `npm install -g nativescript`
3. **Android Studio** con un emulador, o un celular con depuración USB.
4. Comprobar el entorno: `ns doctor android`

## Instalación y ejecución

En PowerShell:

```
git clone https://github.com/sarittarojas29-create/mi-drawer-SaRaS
cd mi-drawer-SaRaS
npm install
ns run android
```

- `git clone` descarga el proyecto.
- `npm install` descarga las librerías (no vienen en el repositorio).
- `ns run android` compila la app y la abre en el emulador o celular conectado.

## Cómo probar

1. Abre la app: se muestra **Home**, y en la terminal aparecen los mensajes de consola.
2. Abre el menú lateral (ícono de tres rayas) y entra a **Tareas**.
3. Toca una tarea: se abre el **detalle** con su título y su estado.
4. Con el botón de regreso vuelves al listado.

## Capturas

![Home](docs/home.png)
![Tareas](docs/tareas.png)
![Detalle](docs/detalle.png)
![Consola](docs/consola.png)

## Uso de herramientas de IA

Se usó el asistente **Claude (Anthropic)** como apoyo para consultar dudas y entender comandos y errores. El proyecto fue creado, ejecutado y probado por la autora. *(Ajusta este apartado según las reglas de atribución del curso.)*

## Autoría

Saray · Ingeniería en Sistemas
