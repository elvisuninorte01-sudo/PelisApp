# PelisApp

PelisApp es una aplicación móvil desarrollada con Ionic, Angular y Capacitor como proyecto académico. Permite explorar un catálogo de películas, consultar información, filtrar por géneros y guardar películas favoritas en una lista personal.

## Características principales

- Catálogo de películas: muestra 60 películas con sus pósteres, títulos, años, géneros y duración.
- Búsqueda: permite encontrar películas por su título.
- Géneros: permite explorar y filtrar películas según su género.
- Mi lista: permite agregar y quitar películas favoritas.
- Persistencia: los identificadores de las películas favoritas se almacenan localmente mediante `localStorage`, conservando la lista entre sesiones.
- Detalles: permite consultar información ampliada de cada película mediante una ventana modal.
- Estados de carga y error: incorpora un indicador de carga y mensajes cuando ocurre un problema al obtener los datos.

## Tecnologías utilizadas

| Tecnología         | Versión |
| Angular            | 22.2.6  |
| Angular CLI        | 22.2.7  |
| Ionic Angular      | 9.0.13  |
| Capacitor          | 8.6.2   |
| Capacitor Android  | 8.6.2   |
| Capacitor Assets   | 4.0.0   |
| TypeScript         | 6.0.3   |
| Node.js            | 26.13.1 |
| npm                | 11.20.0 |
| Java JDK           | 21.0.13 |
| Android SDK        | API 36  |

## Fuente de datos

La aplicación utiliza un archivo JSON local ubicado en:

`src/assets/data/peliculas.json`

El acceso a los datos se realiza mediante el servicio `PeliculasService`, utilizando `HttpClient` y la URL configurada en los archivos de entorno de Angular.

Los favoritos se administran mediante `FavoritosService` y se almacenan en el almacenamiento local del dispositivo con `localStorage`.

## Estructura del proyecto

```text
PelisApp/
├── android/                    # Proyecto nativo de Android
├── apk/                        # APK instalable de la aplicación
│   └── PelisApp.apk
├── assets/                      # Recursos para generar los íconos
│   └── icon.png
├── src/
│   ├── app/
│   │   ├── services/           # Servicios de películas y favoritos
│   │   ├── tab1/                # Pestaña Películas
│   │   ├── tab2/                # Pestaña Géneros
│   │   ├── tab3/                # Pestaña Mi lista
│   │   └── ...
│   ├── assets/
│   │   └── data/
│   │       └── peliculas.json
│   └── environments/           # Configuración de entornos
├── IA.md                        # Documentación del uso de IA
├── capacitor.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Requisitos previos

Para ejecutar el proyecto en un entorno de desarrollo se necesita:

- Node.js y npm.
- Un editor de código, como Visual Studio Code.

Para generar y ejecutar la aplicación Android también se necesita:

- Android Studio.
- Java JDK 21.
- Android SDK API 36.

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/elvisuninorte01-sudo/PelisApp.git
```

2. Ingresar a la carpeta del proyecto:

```bash
cd PelisApp
```

3. Instalar las dependencias:

```bash
npm ci
```

4. Ejecutar la aplicación en el navegador:

```bash
npm start
```

También se puede utilizar `ionic serve` si se dispone de Ionic CLI instalado.

## Compilación

Para generar la versión web de producción:

```bash
npm run build
```

## Ejecución en Android

El proyecto utiliza Capacitor para integrar la aplicación web con Android.

Después de instalar las dependencias y realizar una compilación, se puede sincronizar el proyecto Android:

```bash
npx cap sync android
```

Para abrir el proyecto en Android Studio:

```bash
npx cap open android
```

Desde Android Studio se puede generar el APK mediante:

**Build → Generate App Bundles or APKs → Build APK(s)**

## APK de instalación

La versión instalable de la aplicación se encuentra en el apartado de Releases como `app-debug-.apk` en la forma solicitada por el docente.

Este archivo permite instalar y probar la aplicación en un dispositivo Android compatible.

## Documentación y pruebas

- `IA.md`: documentación sobre el uso de herramientas de inteligencia artificial durante el desarrollo.
- `Documentacion -PelisApp.pdf`: evidencias del funcionamiento de la aplicación mediante capturas de pantalla de sus diferentes secciones.

## Autor

**Elvis Riquelme**

Proyecto académico desarrollado con Ionic, Angular y Capacitor.