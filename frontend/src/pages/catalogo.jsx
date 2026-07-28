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
      <div
        style={{
          background: "#4314baf3",
          minHeight: "100vh",
          position: "relative"
        }}
      >
          <div
            style={{
              padding: "35px 20px 25px"
            }}
          >
            <h1
              style={{
                color: "white",
                margin: 0,
                fontSize: "34px",
                fontWeight: "700"
              }}
            >
              
              Lista de precios
              <div
                  style={{
                    position: "absolute",
                    top: "25px",
                    right: "20px",
                    color: "white",
                    fontSize: "14px",
                    fontWeight: "600",
                    letterSpacing: "1px"
                  }}
                >
                  LA DIAGONAL
                </div>
            </h1>

            <p
              style={{
                color: "#d9cfff",
                marginTop: 8,
                marginBottom: 25
              }}
            >
              Más de {productos.length} productos
            </p>

            <Buscador
              busqueda={busqueda}
              setBusqueda={setBusqueda}
            />
          </div>

          <div
            style={{
              background: "white",
              borderTopLeftRadius: "30px",
              borderTopRightRadius: "30px",
              padding: "20px",
              minHeight: "80vh",
              boxShadow: "0 -8px 30px rgba(0,0,0,.12)"
            }}
          >
            {productosFiltrados.map((producto) => (

              <ProductoCard
                key={producto.id}
                producto={producto}
              />

            ))}
          </div>
      </div>
    );

}

export default Catalogo;