function ProductoCard({ producto }) {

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
          marginLeft: "15px",
          fontWeight: "700",
          color: "#088f27",
          fontSize: "22px"
        }}
      >
        ${Number(producto.precio_venta).toLocaleString("es-AR")}
      </div>

    </div>

  );

}

export default ProductoCard;