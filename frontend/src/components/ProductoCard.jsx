function ProductoCard({ producto }) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        border: "1px solid #e5e5e5",
      }}
    >
      <div
        style={{
          fontSize: "13px",
          color: "#666",
          marginBottom: "6px",
        }}
      >
        {producto.rubro}
      </div>

      <div
        style={{
          fontSize: "18px",
          fontWeight: "600",
          marginBottom: "12px",
        }}
      >
        {producto.descripcion}
      </div>

      <div
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          color: "#0B7A36",
        }}
      >
        ${producto.precio_venta}
      </div>
    </div>
  );
}

export default ProductoCard;