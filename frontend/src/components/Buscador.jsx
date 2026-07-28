function Buscador({ busqueda, setBusqueda }) {
  return (
    <input
      type="text"
      placeholder="🔍 Buscar producto..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
      style={{
        width: "100%",
        padding: "14px",
        fontSize: "16px",
        borderRadius: "10px",
        border: "1px solid #ccc",
        outline: "none",
        marginBottom: "20px",
        boxSizing: "border-box",
      }}
    />
  );
}

export default Buscador;