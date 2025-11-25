const ButtonAction = ()=>{
    let count = 0;
    const handleClick = (e) =>{
        count++;
        let btnText = `Clicked ${count} Times`;
        e.target.innerText = btnText;
    }
    return(
        <>
        <button 
            onClick = {(e)=>handleClick(e)}>
            Clicked {count} Times</button>
        </>
    )
}
export default ButtonAction;