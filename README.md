# Sistema de Gestión de Productos Financieros

Aplicación Angular 19 para visualizar y gestionar productos financieros con búsqueda, paginación, CRUD completo y pruebas unitarias.

## Características

### Junior Requirements (F1, F2, F3)

- **F1 - Listado de Productos**: Visualiza productos desde API REST
- **F2 - Búsqueda/Filtrado**: Busca por nombre y descripción en tiempo real
- **F3 - Paginación**: Selecciona 5, 10 o 20 registros por página

### Bonus Features (F4, F5, F6)

- **F4 - Agregar Producto**: Formulario reactivo con validaciones
- **F5 - Editar Producto**: Modifica productos existentes
- **F6 - Eliminar Producto**: Borra con confirmación modal

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start
```

Accede en `http://localhost:4200/`

## Estructura del Proyecto

```
src/app/
├── features/products/
│   ├── components/
│   │   ├── products-list/      # Lista y búsqueda
│   │   ├── product-form/       # Formulario CRUD
│   │   ├── confirm-modal/      # Modal confirmación
│   │   ├── search-bar/         # Barra de búsqueda
│   │   └── records-per-page/   # Paginación
│   ├── models/
│   │   └── financial-product.model.ts
│   └── services/
│       └── financial-product.service.ts
```

## Stack Técnico

- Angular 19.2.0

## Backend (Solución Implementada)

Como los adjuntos del backend no se incluyeron, se implementó un servidor Express.js completo con todos los endpoints CRUD necesarios.

### Instalación Backend

```bash
cd ../backend-productos
npm install
npm start
```

El servidor estará disponible en `http://localhost:3002`

### Endpoints API

```
GET    /bp/products              # Listar todos
GET    /bp/products/:id          # Obtener uno
GET    /bp/products/verification/:id  # Verificar ID existe
POST   /bp/products              # Crear
PUT    /bp/products/:id          # Actualizar
DELETE /bp/products/:id          # Eliminar
```
