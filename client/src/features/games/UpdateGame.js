import { useState } from "react"
import { Button } from 'primereact/button';
import UpdInputs from "./UpdInputs";




const UpdateGame = ({ id }) => {
    
    const [show, setShow] = useState(false)


    const changeState = () => {
        setShow(!show)
    }

    return (
        <>
            <Button className="btn" label="עדכן משחק" icon="pi pi-bars"  onClick={()=>{changeState()}}/>
            {show && <UpdInputs id={id}></UpdInputs>}
        </>
    )
}
export default UpdateGame