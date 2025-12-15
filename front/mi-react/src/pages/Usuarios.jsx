import React, { useEffect, useState } from "react";
import axios from "axios";

const Usuarios = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const obtenerUsuarios = async () => {
      const respuesta = await axios.get("http://localhost:1000/api/usuarios");
      console.log(respuesta.data); // esto es lo que pegaste arriba
      setUsers(respuesta.data);
    };

    obtenerUsuarios();
  }, []);

  return (
    <div>
      <h1>Usuarios</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Ciudad: {user.address.city}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Usuarios;
