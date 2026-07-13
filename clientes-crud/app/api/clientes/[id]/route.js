import { NextResponse } from "next/server";
import { getCliente, actualizarCliente, eliminarCliente } from "@/lib/db";

// GET /api/clientes/:id
export async function GET(request, { params }) {
  const cliente = getCliente(params.id);
  if (!cliente) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json(cliente);
}

// PUT /api/clientes/:id -> actualiza un cliente existente
export async function PUT(request, { params }) {
  const data = await request.json();

  if (!data.nombre || !data.email) {
    return NextResponse.json(
      { error: "El nombre y el email son obligatorios." },
      { status: 400 }
    );
  }

  const actualizado = actualizarCliente(params.id, data);
  if (!actualizado) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json(actualizado);
}

// DELETE /api/clientes/:id
export async function DELETE(request, { params }) {
  const eliminado = eliminarCliente(params.id);
  if (!eliminado) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
