export default function Campos({label,name,type, value,onChange}){
    return(
        <div>
            <label htmlFor={name}>{label}</label>
            <input 
            type={type} 
            name={name} 
            id={name}
            value={value}
            onChange={onChange}/>
        </div>
    )
}