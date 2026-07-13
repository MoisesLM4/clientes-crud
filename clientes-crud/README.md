# CRUD de Clientes — Next.js + React

CRUD sencillo y funcional para gestionar clientes: listar, buscar, crear,
editar y eliminar. Usa el App Router de Next.js, componentes de React en el
cliente y API Routes en el servidor. Los datos se guardan en un archivo JSON
(`data/clientes.json`), así que no necesitas configurar ninguna base de datos
para probarlo.

## Estructura del proyecto

```
clientes-crud/
├── app/
│   ├── api/
│   │   └── clientes/
│   │       ├── route.js          # GET (listar) y POST (crear)
│   │       └── [id]/route.js     # GET, PUT (editar) y DELETE por id
│   ├── globals.css               # estilos
│   ├── layout.js                 # layout raíz
│   └── page.js                   # UI del CRUD (tabla, modal, buscador)
├── data/
│   └── clientes.json             # "base de datos" en archivo JSON
├── lib/
│   └── db.js                     # funciones de acceso a datos
├── jsconfig.json
├── next.config.js
└── package.json
```

## Cómo correrlo

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abre [http://localhost:3000](http://localhost:3000).

## Qué incluye

- **Listar** clientes en una tabla responsive (se adapta a móvil).
- **Buscar** en tiempo real por nombre, email, empresa o teléfono.
- **Crear** un cliente nuevo mediante un modal con formulario.
- **Editar** un cliente existente reutilizando el mismo modal.
- **Eliminar** con un paso de confirmación para evitar borrados accidentales.
- Validación básica (nombre y email obligatorios) tanto en el cliente como
  en la API.
- Mensajes de error y de confirmación ("Cliente creado", "Cliente
  eliminado", etc.).

## Cómo migrar a una base de datos real

Todo el acceso a datos está aislado en `lib/db.js`
(`getClientes`, `crearCliente`, `actualizarCliente`, `eliminarCliente`).
Para usar Postgres, MySQL, SQLite, Supabase, etc., solo necesitas reemplazar
las funciones de ese archivo por llamadas a tu base de datos o a un ORM
(Prisma, Drizzle...); el resto de la app (API routes y la UI) no cambia.

## Notas

- El archivo `data/clientes.json` se crea automáticamente con dos clientes
  de ejemplo la primera vez que corres la app, si no existe.
- Este enfoque de archivo JSON es ideal para prototipos y demos. En
  producción sobre plataformas serverless (como Vercel) el sistema de
  archivos no es persistente entre despliegues, así que en ese caso conviene
  migrar a una base de datos real siguiendo la sección de arriba.
