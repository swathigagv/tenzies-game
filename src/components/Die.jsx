export default function die(props){
    const styles ={
        backgroundColor:props.isheld? "aquamarine": "white"
    }
    return(
        <button 
        style={styles} 
        className='roll-die-container'
        onClick={props.hold}
        aria-label={`Die with value ${props.value}, 
        ${props.isHeld ? "held" : "not held"}`}
        >{props.value}</button>
    )
}