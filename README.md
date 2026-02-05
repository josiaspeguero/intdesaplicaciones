# Aplicación Móvil con Ionic y React

Esta aplicación fue desarrollada como parte de una tarea para demostrar el uso de Ionic con React. Incluye navegación, lógica personalizada y presentación de datos.

## Estructura del Proyecto

El proyecto sigue la estructura estándar de Ionic React:

```
src/
├── components/
│   ├── Menu.tsx        # Menú lateral de navegación
│   └── Menu.css        # Estilos del menú
├── pages/
│   ├── Home.tsx        # Página inicial (Datos Personales)
│   ├── Sumadora.tsx    # Suma de dos números
│   ├── Traductor.tsx   # Traductor de números a letras (1-1000)
│   ├── Tabla.tsx       # Tabla de multiplicar (x13)
│   └── Experiencia.tsx # Video de experiencia personal
├── App.tsx             # Configuración principal de rutas y menú
└── theme/              # Variables globales de estilo
```

## Requisitos Previos

- Node.js (versión recomendada LTS)
- NPM (incluido con Node.js)

## Cómo Ejecutar la Aplicación

1.  **Instalar dependencias:**
    Abre una terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```

2.  **Ejecutar en modo desarrollo:**
    Para ver la aplicación en el navegador:
    ```bash
    npm start
    # O si usas Vite (como en este proyecto):
    npm run dev
    ```
    La aplicación se abrirá en `http://localhost:8100` (o el puerto que indique la terminal).

3.  **Compilar para producción:**
    ```bash
    npm run build
    ```

## Personalización

- **Datos Personales**: Editar `src/pages/Home.tsx`.
- **Video de Experiencia**: Editar el `src` del iframe en `src/pages/Experiencia.tsx`.

## Características

- **Menú Lateral**: Navegación fluida entre secciones.
- **Sumadora**: Validación simple de entradas numéricas.
- **Traductor**: Algoritmo personalizado para convertir números a texto en español.
- **Tabla**: Generación dinámica de listas.
- **Responsive**: Se adapta a dispositivos móviles y escritorio.
