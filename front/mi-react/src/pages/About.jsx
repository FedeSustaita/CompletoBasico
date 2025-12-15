import { useState } from "react";
import axios from "axios";
const About = () => {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [mail, setMail] = useState("");
    const [direccion, setDireccion] = useState("");
    const envioDeDatos=async(e)=>{
        e.preventDefault()
        const nuevo={
            name:nombre,
            username:apellido,
            email:mail,
            address:direccion
        }
        const respuesta = await axios.post("http://localhost:1000/api/crearUsuario", nuevo);
        console.log("Usuario creado:", respuesta.data);
    }
    return(
        <form onSubmit={envioDeDatos}>
            <label htmlFor="nombre">Nombre:</label>
            <input type="text" name="nombre" id="nombre" onChange={(e) =>setNombre(e.target.value)}/>
            <br />
            <br />
            <label htmlFor="apellido">Apellido:</label>
            <input type="text" name="apellido" id="apellido" onChange={(e) =>setApellido(e.target.value)}/>
            <br />
            <br />
            <label htmlFor="mail">Mail:</label>
            <input type="text" name="mail" id="mail" onChange={(e) =>setMail(e.target.value)}/>
            <br />
            <br />
            <label htmlFor="direccion">Direccion:</label>
            <input type="text" name="direccion" id="direccion" onChange={(e) =>setDireccion(e.target.value)}/>
            <br />
            <br />
            <button type="submit">Enviar</button>
        </form>
    )
};

export default About;
