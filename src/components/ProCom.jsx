function ProCom(props){
    console.log(props);
    return(
        <>
        <p>This is the example for props</p>
        <p>{props.name}</p>
        <p>{props.desc}</p>
        </>
    )
}
export default ProCom