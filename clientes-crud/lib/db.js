import fs from "fs";
import path from "path";

// "Base de datos" simple basada en un archivo JSON.
// Suficiente para un CRUD sencillo; para producción real
// lo ideal sería reemplazar esto por Postgres, MySQL, etc.

const DB_PATH = path.join(process.cwd(), "data", "clientes.json");

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = [
      {
        id: 1,
        nombre: "María Gómez",
        email: "maria.gomez@example.com",
        telefono: "+51 987 654 321",
        empresa: "Andina Textiles",
        creadoEn: new Date().toISOString(),
      },
      {
        id: 2,
        nombre: "Carlos Ruiz",
        email: "carlos.ruiz@example.com",
        telefono: "+51 912 345 678",
        empresa: "Ruiz Consultores",
        creadoEn: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2));
  }
}

export function getClientes() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function saveClientes(clientes) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(clientes, null, 2));
}

export function getCliente(id) {
  const clientes = getClientes();
  return clientes.find((c) => c.id === Number(id));
}

export function crearCliente(data) {
  const clientes = getClientes();
  const nuevoId =
    clientes.length > 0 ? Math.max(...clientes.map((c) => c.id)) + 1 : 1;

  const nuevoCliente = {
    id: nuevoId,
    nombre: data.nombre?.trim() || "",
    email: data.email?.trim() || "",
    telefono: data.telefono?.trim() || "",
    empresa: data.empresa?.trim() || "",
    creadoEn: new Date().toISOString(),
  };

  clientes.push(nuevoCliente);
  saveClientes(clientes);
  return nuevoCliente;
}

export function actualizarCliente(id, data) {
  const clientes = getClientes();
  const index = clientes.findIndex((c) => c.id === Number(id));
  if (index === -1) return null;

  clientes[index] = {
    ...clientes[index],
    nombre: data.nombre?.trim() ?? clientes[index].nombre,
    email: data.email?.trim() ?? clientes[index].email,
    telefono: data.telefono?.trim() ?? clientes[index].telefono,
    empresa: data.empresa?.trim() ?? clientes[index].empresa,
  };

  saveClientes(clientes);
  return clientes[index];
}

export function eliminarCliente(id) {
  const clientes = getClientes();
  const existe = clientes.some((c) => c.id === Number(id));
  if (!existe) return false;

  const filtrados = clientes.filter((c) => c.id !== Number(id));
  saveClientes(filtrados);
  return true;
}
