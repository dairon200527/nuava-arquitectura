import Campos from "../Fracmentos/Campos";
import Boton from "../Fracmentos/Boton";
import Titulo from "../Fracmentos/Titulo";


export default function Formulario({campos,botones,palabra,formData,onChange,onSubmit}){
    return(
        <div>
            <form onSubmit={onSubmit}>
                <Titulo palabra={palabra}/>
                <div>
                    {campos.map((coso)=>(
                        <Campos
                        key={coso.name}
                        label={coso.name}
                        name={coso.name}
                        type={coso.type}
                        value={formData[coso.name]}
                        onChange={onChange}
                        />
                    ))}

                    {botones.map((coso)=>(
                        <Boton
                        key={coso.texto}
                        type={coso.type}
                        texto={coso.texto}
                        />
                    ))}


                </div>
            </form>
        </div>
    )
}