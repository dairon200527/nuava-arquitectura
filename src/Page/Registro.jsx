import Formulario from "../Orquestador/Formulario";
import {useFormulario} from "../Hook/UseFormulario"
const campos = [
  { label: "Nombre", name: "nombre", type: "text" },
    { label: "Correo", name: "correo", type: "email" },
    { label: "Telefono", name: "telefono", type: "text" },
    { label: "Usuario", name: "usuario", type: "text" },
    { label: "Contraseña", name: "password", type: "password" }
];

const botones = [
    { texto: "Registrarse", type: "submit" },
    { texto: "Iniciar", type: "button" }
];

export default function Registro() {
    const {formData, handleChange ,handleSubmit}= useFormulario(campos)
    return (
        <div>
            <Formulario
                palabra="Registrarse pahh"
                campos={campos}
                botones={botones}
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}

            />
        </div>
    );
}

