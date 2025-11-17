import { InputText } from "primereact/inputtext";
import { Button } from 'primereact/button';
import {  useRef, useState } from "react";
import { useGetGameByIdQuery, useUpdateGameMutation } from "./gamesApiSlice";
import { Toast } from "primereact/toast";

const UpdInputs = ({ id }) => {
    const toast = useRef(null);
    const { data: game = {} } = useGetGameByIdQuery(id)
    const [name, setName] = useState(game.name)
    const [price, setPrice] = useState(game.price)
    const [code, setCode] = useState(game.code)
    const [quantity, setQuantity] = useState(game.quantity)
    const [image, setImage] = useState(game.image)

    const [updGame,] = useUpdateGameMutation()
    
    const updGameFunc = () => {
        if (!name && !code && !quantity && !price && !image)
            toast.current.show({ severity: 'warn', summary: 'שים לב:', detail: 'לא הכנסת פרטים לעדכון!', life: 3000 });
        else {
            updGame({ id, code, name, price, quantity, image })
            toast.current.show({ severity: 'success', summary: '!עודכן', detail: '!המשחק עודכן בהצלחה', life: 3000 });
        }
    }



    return (
        <>
            <Toast ref={toast} />
            <div className="card flex flex-column align-items-center gap-3 p-4" id="updDiv">
                <InputText placeholder="שם המוצר" value={name} onChange={(e) => setName(e.target.value)} className="inpUpd" />
                <InputText keyfilter="int" placeholder="קוד" value={code} onChange={(e) => setCode(e.target.value)} className="inpUpd" />
                <InputText keyfilter="int" placeholder="כמות" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="inpUpd" />
                <InputText placeholder="שם תמונה" value={image} onChange={(e) => setImage(e.target.value)} className="inpUpd" />
                <InputText placeholder="מחיר" value={price} onChange={(e) => setPrice(e.target.value)} className="inpUpd" />
                <Button className="btn" label="עדכן פרטים" onClick={updGameFunc} id="updBtn" />
            </div >
        </>

    )
}


export default UpdInputs