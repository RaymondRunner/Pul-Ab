# Pulso Abierto - MOD4

## Descripción

Pulso Abierto es una aplicación web desarrollada como parte de la
Actividad Práctica Integradora de la materia Programación Web.

La aplicación permite consultar las cotizaciones de Bitcoin, Ethereum
y Solana, realizar búsquedas, seleccionar monedas de cotización,
consultar detalles y administrar criptomonedas favoritas.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Zustand
- React Router
- Vitest
- Testing Library
- ESLint
- Git y GitHub
- Vercel

## Requisitos

- Node.js
- npm
- Git

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/RaymondRunner/Pul-Ab.git
```

Ingresar a la carpeta del proyecto:

```bash
cd Pul-Ab
```

Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

## Pruebas automatizadas

```bash
npm run test
```

## Análisis de código

```bash
npm run lint
```

## Generación del build productivo

```bash
npm run build
```

Los archivos compilados se generan en el directorio `dist`.

## Comprobación del build productivo

```bash
npm run preview
```

## Mejora de mantenibilidad

### Problema identificado

La normalización del término de búsqueda se realizaba repetidamente
dentro del filtro de criptomonedas en el componente HomePage.

### Modificación realizada

Se extrajo la normalización del término de búsqueda a una constante
denominada `normalizedSearchTerm`, evitando operaciones repetidas
y mejorando la legibilidad del código sin modificar su comportamiento.

### Verificación de regresiones

Se ejecutaron las pruebas automatizadas, el análisis de código
y el build productivo. También se comprobó manualmente el
funcionamiento del buscador y del filtro de favoritos.

No se detectaron regresiones en las funcionalidades comprobadas.

## Despliegue

La aplicación se encuentra publicada en Vercel.

Configuración del despliegue:

- Framework: Vite.
- Rama: main.
- Comando de build: `npm run build`.
- Directorio de salida: `dist`.
- Instalación de dependencias: automática.

### Enlaces

- Aplicación publicada: https://pul-ab.vercel.app
- Repositorio: https://github.com/RaymondRunner/Pul-Ab

## Verificación final

Fecha de verificación: 1 de diciembre de 2026.

| Verificación | Resultado |
|---|---|
| Pruebas automatizadas | 8 de 8 superadas |
| Archivos de pruebas | 3 de 3 superados |
| ESLint | Sin errores |
| Build productivo | Generado correctamente |
| Preview local | Comprobado correctamente |
| Despliegue en Vercel | Realizado correctamente |

### Comprobaciones funcionales

- [x] Consulta de precios mediante la API.
- [x] Navegación entre listado y detalles.
- [x] Acceso y recarga de rutas de detalle.
- [x] Administración de favoritos.
- [x] Persistencia de favoritos.
- [x] Funcionamiento del formulario y su validación.
- [x] Diseño responsivo en móvil y escritorio.

La versión final fue comprobada tanto en el entorno local
como en la aplicación publicada en Vercel.
