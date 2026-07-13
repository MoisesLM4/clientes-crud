import { NextResponse } from "next/server";
import { getClientes, crearCliente } from "@/lib/db";

// GET /api/clientes -> lista todos los clientes
export async function GET() {
  const clientes = getClientes();
  return NextResponse.json(clientes);
}

// POST /api/clientes -> crea un nuevo cliente
export async function POST(request) {
  const data = await request.json();

  if (!data.nombre || !data.email) {
    return NextResponse.json(
      { error: "El nombre y el email son obligatorios." },
      { status: 400 }
    );
  }

  const nuevoCliente = crearCliente(data);
  return NextResponse.json(nuevoCliente, { status: 201 });
}
