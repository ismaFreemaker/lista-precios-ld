import { useState } from "react";
import { leerExcel } from "../utils/excel";
import { supabase } from "../services/supabase";

function Panel() {

  const [productos, setProductos] = useState([]);
  const [mapeo, setMapeo] = useState({
          descripcion: "Descripcion",
          precio: "Lista1",
          precioLista: "PrecioCompra",
          rubro: "Rubro",
          marca: "Marca"
        });
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const [mensaje, setMensaje] = useState("");


  async function seleccionarArchivo(e) {

    const file = e.target.files[0];

    if (!file) return;

    const datos = await leerExcel(file);

    console.table(datos);

    setProductos(datos);

  }


  async function confirmarActualizacion() {

    setMensaje("Actualizando...");


    const { data: existentes, error } = await supabase
      .from("productos")
      .select("*");


    if (error) {

      console.error("ERROR TRAER PRODUCTOS:", error);
      setMensaje("Error al traer productos");
      return;

    }


    let actualizados = 0;
    let nuevos = 0;
    let errores = [];


    for (const producto of productos) {


      const descripcionExcel = producto.Descripcion
        ?.trim()
        .toLowerCase();


      const encontrado = existentes.find(
        (item) =>
          item.descripcion
            ?.trim()
            .toLowerCase() === descripcionExcel
      );


      const datosGuardar = {

        descripcion: producto[mapeo.descripcion],
        marca: producto[mapeo.marca],
        rubro: producto[mapeo.rubro],
        precio_lista: Number(producto[mapeo.precioLista]),
        precio_venta: Number(producto[mapeo.precio]),
        activo: true

        };

      console.log("ENVIANDO:", datosGuardar);


      if (encontrado) {


        const { error } = await supabase
          .from("productos")
          .update(datosGuardar)
          .eq("id", encontrado.id);


        if (error) {

          console.error("ERROR UPDATE:", error);

          errores.push({
            producto: producto.Descripcion,
            error: error.message
          });

        } else {

          actualizados++;

        }


      } else {


        const { data, error } = await supabase
          .from("productos")
          .insert(datosGuardar)
          .select();


        if (error) {

          console.error("ERROR INSERT:", error);

          errores.push({
            producto: producto.Descripcion,
            error: error.message
          });

        } else {

          console.log("INSERT OK:", data);

          nuevos++;

        }

      }

    }


    console.log("ERRORES:", errores);


    setMensaje(
      `Finalizado. Actualizados: ${actualizados}. Nuevos: ${nuevos}. Errores: ${errores.length}`
    );


    setMostrarConfirmacion(false);

  }



  return (

    <div style={{ padding: 20 }}>

      <h1>Panel de Administración</h1>


      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={seleccionarArchivo}
      />


      <p>
        Productos encontrados: <b>{productos.length}</b>
        {productos.length > 0 && (

        <div
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginTop: 20,
            marginBottom: 20,
            borderRadius: 8
          }}
        >

        <h3>Mapeo de columnas</h3>

        {[
          ["descripcion","Descripción"],
          ["precio","Precio"],
          ["precioCompra","Precio Compra"],
          ["rubro","Rubro"],
          ["marca","Marca"]
        ].map(([campo,titulo])=>(

        <div
        key={campo}
        style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:10
        }}
        >

        <label>{titulo}</label>

        <select
        value={mapeo[campo]}
        onChange={(e)=>
        setMapeo({
        ...mapeo,
        [campo]:e.target.value
        })
        }
        >

        {Object.keys(productos[0]).map(col=>(
        <option
        key={col}
        value={col}
        >
        {col}
        </option>
        ))}

        </select>

        </div>

        ))}

        </div>

        )}
      </p>


      {productos.length > 0 && (

        <>

          <div
            style={{
              maxHeight: "500px",
              overflowY: "auto",
              border: "1px solid #ccc"
            }}
          >

            <table
              border="1"
              style={{
                borderCollapse: "collapse",
                width: "100%"
              }}
            >

              <thead>

                <tr>

                  {Object.keys(productos[0]).map((columna) => (

                    <th key={columna}>
                      {columna}
                    </th>

                  ))}

                </tr>

              </thead>


              <tbody>

                {productos.map((producto, index) => (

                  <tr key={index}>

                    {Object.values(producto).map((valor, i) => (

                      <td key={i}>
                        {valor}
                      </td>

                    ))}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          <button
            style={{ marginTop: 20 }}
            onClick={() => setMostrarConfirmacion(true)}
          >
            Actualizar lista de precios
          </button>


        </>

      )}



      {mostrarConfirmacion && (

        <div>

          <p>
            ¿Actualizar {productos.length} productos?
          </p>


          <button onClick={confirmarActualizacion}>
            Confirmar
          </button>


          <button
            onClick={() => setMostrarConfirmacion(false)}
          >
            Cancelar
          </button>

        </div>

      )}



      <p>{mensaje}</p>


    </div>

  );

}


export default Panel;
