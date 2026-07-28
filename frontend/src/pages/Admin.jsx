import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function Admin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function ingresar(e) {

    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({

      email,
      password,

    });

    if (error) {

      alert("Email o contraseña incorrectos.");
      return;

    }

    navigate("/admin/panel");

  }

  return (

    <div
      style={{
        maxWidth: "450px",
        margin: "40px auto",
        padding: "20px"
      }}
    >

      <h1>Panel de Administración</h1>

      <form onSubmit={ingresar}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            fontSize: "16px"
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            fontSize: "16px"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Ingresar
        </button>

      </form>

    </div>

  );

}

export default Admin;