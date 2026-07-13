"use client";

import { useEffect, useMemo, useState } from "react";

const FORM_VACIO = { nombre: "", email: "", telefono: "", empresa: "" };

export default function PaginaClientes() {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [formulario, setFormulario] = useState(FORM_VACIO);
  const [errorForm, setErrorForm] = useState("");
  const [guardando, setGuardando] = useState(false);

  const [clienteAEliminar, setClienteAEliminar] = useState(null);
  const [aviso, setAviso] = useState("");

  async function cargarClientes() {
    setCargando(true);
    try {
      const res = await fetch("/api/clientes");
      const data = await res.json();
      setClientes(data);
    } catch (e) {
      setAviso("");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarClientes();
  }, []);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 2500);
    return () => clearTimeout(t);
  }, [aviso]);

  const clientesFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return clientes;
    return clientes.filter((c) =>
      [c.nombre, c.email, c.empresa, c.telefono]
       .join(" ")
       .toLowerCase()
       .includes(q)
    );
  }, [clientes, busqueda]);

  function abrirCrear() {
    setClienteEditando(null);
    setFormulario(FORM_VACIO);
    setErrorForm("");
    setModalAbierto(true);
  }

  function abrirEditar(cliente) {
    setClienteEditando(cliente);
    setFormulario({
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
      empresa: cliente.empresa,
    });
    setErrorForm("");
    setModalAbierto(true);
  }

  function cerrarModal() {
    if (guardando) return;
    setModalAbierto(false);
  }

  async function guardarCliente(e) {
    e.preventDefault();
    setErrorForm("");

    if (!formulario.nombre.trim() ||!formulario.email.trim()) {
      setErrorForm("El nombre y el email son obligatorios.");
      return;
    }

    setGuardando(true);
    try {
      const esEdicion = Boolean(clienteEditando);
      const url = esEdicion
       ? `/api/clientes/${clienteEditando.id}`
        : "/api/clientes";
      const res = await fetch(url, {
        method: esEdicion? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulario),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorForm(data.error || "Ocurrió un error al guardar.");
        return;
      }

      await cargarClientes();
      setModalAbierto(false);
      setAviso(esEdicion? "Cliente actualizado." : "Cliente creado.");
    } catch (e) {
      setErrorForm("No se pudo conectar con el servidor.");
    } finally {
      setGuardando(false);
    }
  }

  async function confirmarEliminar() {
    if (!clienteAEliminar) return;
    try {
      await fetch(`/api/clientes/${clienteAEliminar.id}`, {
        method: "DELETE",
      });
      await cargarClientes();
      setAviso("Cliente eliminado.");
    } finally {
      setClienteAEliminar(null);
    }
  }

  return (
    <>
      {/* AQUÍ ESTÁ TU BIENVENIDA */}
    <div style={{textAlign: 'center', padding: '20px', backgroundColor: 'white', color: '#2563eb', border: '2px solid #2563eb', borderRadius: '10px', margin: '20px'}}>
  <h1 style={{fontSize: '36px', margin: 0}}>Bienvenido Moisés</h1>
  <p style={{margin: '5px 0 0 0'}}>Sistema de Gestión de Clientes</p>
</div>
      {/* TODO TU CODIGO SIGUE IGUAL */}
      <div className="contenedor">
        <div className="encabezado">
          <div>
            <h1>Clientes</h1>
            <p>
              {clientes.length}{" "}
              {clientes.length === 1? "cliente registrado" : "clientes registrados"}
            </p>
          </div>
          <button className="btn btn-primario" onClick={abrirCrear}>
            + Nuevo cliente
          </button>
        </div>

        {aviso && <div className="aviso">{aviso}</div>}

        <input
          className="buscador"
          type="text"
          placeholder="Buscar por nombre, email, empresa o teléfono..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <div className="tarjeta">
          {cargando? (
            <div className="cargando">Cargando clientes...</div>
          ) : clientesFiltrados.length === 0? (
            <div className="vacio">
              {busqueda
               ? "No se encontraron clientes con ese criterio."
                : "Todavía no hay clientes. Crea el primero con el botón de arriba."}
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {clientesFiltrados.map((cliente) => (
                  <tr key={cliente.id}>
                    <td>
                      <div className="nombre-cliente">{cliente.nombre}</div>
                      {cliente.empresa && (
                        <div className="empresa-cliente">{cliente.empresa}</div>
                      )}
                    </td>
                    <td>{cliente.email}</td>
                    <td>{cliente.telefono || "—"}</td>
                    <td>
                      <div className="acciones">
                        <button
                          className="btn btn-secundario"
                          onClick={() => abrirEditar(cliente)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-peligro"
                          onClick={() => setClienteAEliminar(cliente)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {modalAbierto && (
          <div className="overlay" onClick={cerrarModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{clienteEditando? "Editar cliente" : "Nuevo cliente"}</h2>

              {errorForm && <div className="error">{errorForm}</div>}

              <form onSubmit={guardarCliente}>
                <div className="campo">
                  <label htmlFor="nombre">Nombre completo *</label>
                  <input
                    id="nombre"
                    type="text"
                    value={formulario.nombre}
                    onChange={(e) =>
                      setFormulario({...formulario, nombre: e.target.value })
                    }
                    autoFocus
                  />
                </div>

                <div className="campo">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    type="email"
                    value={formulario.email}
                    onChange={(e) =>
                      setFormulario({...formulario, email: e.target.value })
                    }
                  />
                </div>

                <div className="campo">
                  <label htmlFor="telefono">Teléfono</label>
                  <input
                    id="telefono"
                    type="text"
                    value={formulario.telefono}
                    onChange={(e) =>
                      setFormulario({...formulario, telefono: e.target.value })
                    }
                  />
                </div>

                <div className="campo">
                  <label htmlFor="empresa">Empresa</label>
                  <input
                    id="empresa"
                    type="text"
                    value={formulario.empresa}
                    onChange={(e) =>
                      setFormulario({...formulario, empresa: e.target.value })
                    }
                  />
                </div>

                <div className="modal-acciones">
                  <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={cerrarModal}
                    disabled={guardando}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primario"
                    disabled={guardando}
                  >
                    {guardando? "Guardando..." : "Guardar"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {clienteAEliminar && (
          <div className="overlay" onClick={() => setClienteAEliminar(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Eliminar cliente</h2>
              <p style={{ color: "var(--texto-suave)", fontSize: 14 }}>
                ¿Seguro que quieres eliminar a{" "}
                <strong>{clienteAEliminar.nombre}</strong>? Esta acción no se
                puede deshacer.
              </p>
              <div className="modal-acciones">
                <button
                  className="btn btn-secundario"
                  onClick={() => setClienteAEliminar(null)}
                >
                  Cancelar
                </button>
                <button className="btn btn-peligro" onClick={confirmarEliminar}>
                  Sí, eliminar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}