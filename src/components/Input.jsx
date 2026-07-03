
export default function InputComp(props){
     () => console.log(props)
    return(
        <div className="InputComp">
            <label htmlFor={props.name}>{props.name}</label><br/>
            <input type={props.tipo} name={props.name} id={props.id} placeholder={props.p}  />
        </div>
    )
}