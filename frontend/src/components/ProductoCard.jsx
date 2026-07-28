function ProductoCard({ producto }) {
  const precioActual = Number(producto.precio_venta);
  const precioOriginal = Math.round(precioActual / 0.8);
    
  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 5px",
        borderBottom: "1px solid #ececec"
      }}
    >

      <div style={{ flex: 1 }}>

        <div
          style={{
            fontSize: "16px",
            fontWeight: "600",
            color: "#222"
          }}
        >
          {producto.descripcion}
        </div>

        <div
          style={{
            fontSize: "13px",
            color: "#888",
            marginTop: "4px"
          }}
        >
          {producto.marca}
        </div>

      </div>

      <div
        style={{
          textAlign: "right",
          minWidth: "120px"
        }}
      >

        <div
          style={{
            color: "#d32f2f",
            textDecoration: "line-through",
            fontSize: "15px"
          }}
        >
          ${precioOriginal.toLocaleString("es-AR")}
        </div>

        <div
          style={{
            display: "inline-block",
            background: "#16a34a",
            color: "white",
            padding: "2px 8px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "bold",
            marginTop: "4px",
            marginBottom: "6px"
          }}
        >
          20% OFF
        </div>

        <div
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#4c10e3"
          }}
        >
          ${precioActual.toLocaleString("es-AR")}
        </div>

      </div>
    </div>

  );

}

export default ProductoCard;