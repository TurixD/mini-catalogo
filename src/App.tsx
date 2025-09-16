import React, { useState } from "react";
import ProductoCard from "./ProductoCard";
import './App.css'

// Log a sample number as currency in Spanish (Mexico)
console.log((12345).toLocaleString("es-Mx", { style: "currency", currency: "MXN" }));

type Producto = {
  nombre: string;
  precio: number;
};

type ProductoCardProps = {
    nombre: string;
    precio: number;
};

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [productos, setProductos] = useState<Producto[]>([
    { nombre: "Laptop", precio: 1000 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Monitor", precio: 300 },
    { nombre: "Teclado", precio: 50 },
    { nombre: "PC", precio: 1200 },
  ]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoPrecio, setNuevoPrecio] = useState<number>(0);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const agregarProducto = () => {
    if (nuevoNombre.trim() !== "" && nuevoPrecio > 0) {
      setProductos([
        ...productos,
        { nombre: nuevoNombre, precio: nuevoPrecio },
      ]);
      setNuevoNombre("");
      setNuevoPrecio(0);
    }
  };

  const quitarProducto = (index: number) => {
    const nuevosProductos = [...productos];
    nuevosProductos.splice(index, 1);
    setProductos(nuevosProductos);
  }

  const  cantidad = productosFiltrados.length;
  const total = productosFiltrados.reduce((acc, producto) => acc + producto.precio, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "20px" }}>Mini Catalogo</h1>

      {/* Resumen de búsqueda */}
      <h2 style={{ marginBottom: "20px" }}>
        Productos encontrados: {cantidad} | Precio total: {total.toLocaleString("es-MX", { style: "currency", currency: "MXN" })}
      </h2>

      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ padding: "8px", width: "200px", marginBottom: "20px" }}
      />

      {/* Lista */}
      <div style={{ minHeight: "250px" }}>
        {productosFiltrados.map((producto, index) => (
          <ProductoCard
            key={index}
            nombre={producto.nombre}
            precio={producto.precio}
          />
        ))}
      </div>

      {/* Formulario */}
      <div style={{ marginTop: "20px" }}>
        <h2>Agregar Producto</h2>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          type="number"
          placeholder="Precio del producto"
          value={nuevoPrecio}
          onChange={(e) => setNuevoPrecio(parseFloat(e.target.value))}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={agregarProducto} style={{ padding: "8px 16px" }}>
          Agregar
        </button>
      </div>
      {/* Boton Quitar */} 
      <div style={{ marginTop: "20px" }}>
        <h2>Quitar Producto</h2>
        <input
          type="number"
          placeholder="Indice del producto a quitar"
          style={{ padding: "8px", marginRight: "10px" }}
          onChange={(e) => quitarProducto(parseInt(e.target.value))}
        />
    </div>
    {/*Contador de productos y precio total*/}
    <div style={{ marginTop: "20px" }}>
      <h2>Total de Productos: {productos.length}</h2>
      <h2>
        Precio Total: {productos.reduce((total, producto) => total + producto.precio, 0).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
      </h2>
    </div>
    </div>
  );
}

export default App;
