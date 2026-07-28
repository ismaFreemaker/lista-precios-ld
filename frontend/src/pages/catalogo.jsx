import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import Fuse from "fuse.js";
import ProductoCard from "../components/ProductoCard";
import Buscador from "../components/Buscador";

function Catalogo() {

  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {

    const { data, error } = await supabase
      .from("productos")
      .select("*");

    if (error) return;

    setProductos(data);

  }

  const fuse = new Fuse(productos, {
    keys: [
      "descripcion",
      "marca",
      "rubro"
    ],
    threshold: 0.35,
    ignoreLocation: true
  });

  const productosFiltrados = busqueda
    ? fuse.search(busqueda).map((r) => r.item)
    : productos;

  return (

    <div style={{ padding: 20, maxWidth: 700, margin: "0 auto" }}>

      <h1>Lista de precios</h1>

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

      {productosFiltrados.map((producto) => (

        <ProductoCard
          key={producto.id}
          producto={producto}
        />

      ))}

    </div>

  );

}

export default Catalogo;