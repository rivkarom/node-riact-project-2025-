
import React, { useEffect, useRef, useState } from "react";
import { InputText } from "primereact/inputtext";
import { useAddGameMutation } from "../../features/games/gamesApiSlice"
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

const AddGame = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [code, setCode] = useState('')
    const [quantity, setQuantity] = useState('')
    const [image, setImage] = useState('')

    const toast = useRef(null);

    const [addGameFunc, { isError, isSuccess }] = useAddGameMutation()

    const addGame = () => {
        if (!code || !name || !quantity || !price || !image)
            toast.current.show({severity:'error', summary: 'לא הכנסת פרטי משחק!', detail:'', life: 3000});
        else
            addGameFunc({ code, name, quantity, price, image })
    }
    useEffect(() => {
        if (isSuccess) {
            toast.current.show({severity:'success', summary:'!המשחק נקלט בהצלחה', detail:'', life: 3000});
            setCode(''); setImage(''); setName(''); setPrice(''); setQuantity('')
        }
        if (isError)
            toast.current.show({severity:'error', summary: ':שגיאה', detail:"!קוד זה כבר קיים", life: 3000});
    }, [isSuccess, isError])

    return (
        <>
        <h2>הוספת משחק</h2>
        <div className="card flex flex-column align-items-center gap-3 p-4" id="addG">
            <Toast ref={toast} />
            
            <InputText placeholder="שם המוצר" value={name} onChange={(e) => setName(e.target.value)} />
            <InputText keyfilter="int" placeholder="קוד" value={code} onChange={(e) => setCode(e.target.value)} />
            <InputText keyfilter="int" placeholder="כמות" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            <InputText placeholder="שם תמונה" value={image} onChange={(e) => setImage(e.target.value)} />
            <InputText placeholder="מחיר" value={price} onChange={(e) => setPrice(e.target.value)} />
            <Button className="btn" onClick={addGame} label="addGame" />
        </div >
        </>
    )
}
export default AddGame