function ProductoCard({ producto }) {
  return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px",
          borderBottom: "1px solid #e5e5e5",
          background: "#fff"
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "17px",
              fontWeight: "600",
              color: "#222"
            }}
          >
            {producto.descripcion}
          </div>

          <div
            style={{
              marginTop: "4px",
              fontSize: "14px",
              color: "#777"
            }}
          >
            {producto.marca}
          </div>
        </div>

        <div
          style={{
            marginLeft: "20px",
            fontSize: "26px",
            fontWeight: "bold",
            color: "#0b8f3b",
            whiteSpace: "nowrap"
          }}
        >
          ${producto.precio_venta}
        </div>
      </div>
    );
}

export default ProductoCard;