import * as XLSX from "xlsx";

export function leerExcel(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = (e) => {

      const data = new Uint8Array(e.target.result);

      const workbook = XLSX.read(data, { type: "array" });

      const hoja = workbook.Sheets[workbook.SheetNames[0]];

      const json = XLSX.utils.sheet_to_json(hoja);

      resolve(json);

    };

    reader.onerror = reject;

    reader.readAsArrayBuffer(file);

  });

}