function Buscador({ busqueda, setBusqueda }) {
  return (
    <input
      type="text"
      placeholder="🔍 Buscar producto..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "16px",
        borderRadius: "15px",
        border: "none",
        outline: "none",
        fontSize: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,.15)"
      }}
    />
  );
}

export default Buscador;