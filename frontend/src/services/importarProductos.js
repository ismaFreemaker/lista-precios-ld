import { supabase } from "./supabase";

export async function obtenerProductos() {

  const { data, error } = await supabase
    .from("productos")
    .select("*");

  if (error) throw error;

  return data;

}

 export async function insertarProducto(producto) {

  const { error } = await supabase
    .from("productos")
    .insert(producto);

  if (error) throw error;

}

export async function actualizarProducto(id, producto) {

  const { error } = await supabase
    .from("productos")
    .update(producto)
    .eq("id", id);

  if (error) throw error;

}

export async function importarProductos(productosExcel) {

  const productosBD = await obtenerProductos();

  const mapa = new Map();

  productosBD.forEach((producto) => {

    mapa.set(
      producto.codigo?.toLowerCase().trim(),
      producto
    );

  });

  const codigosImportados = new Set();

  for (const fila of productosExcel) {

    const codigo = String(fila.Codigo || "").trim();

    if (!codigo) continue;

    codigosImportados.add(codigo.toLowerCase());

    const producto = {

      codigo,

      rubro: fila.Rubro,

      descripcion: fila.Descripcion,

      precio_lista: Number(fila.PrecioCompra),

      precio_venta: Number(fila.Lista1),

      proveedor: fila.idProveedor,

      marca: fila.Marca,

      activo: true,

      fecha_importacion: new Date()

    };

    const existente = mapa.get(codigo.toLowerCase());

    if (existente) {

      await actualizarProducto(
        existente.id,
        producto
      );

    }

    else {

      await insertarProducto(producto);

    }

  }

}

