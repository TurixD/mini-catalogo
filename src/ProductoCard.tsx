import React, { type JSX } from "react";

type ProductoCardProps = {
    nombre: string;
    precio: number;
};

function ProductoCard({ nombre, precio }: ProductoCardProps): JSX.Element {
    // Add the console.log as requested
    console.log(precio.toLocaleString("es-MX", { style: "currency", currency: "MXN" }));

    return (
        <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px", width: "200px", textAlign: "center" }}>
            <h3 style={{ margin: "0 0 8px 0" }}>{nombre}</h3>
            <p style={{ margin: "0", fontWeight: "bold" }}>${precio.toFixed(2)}</p>
        </div>
    );
}

export default ProductoCard;