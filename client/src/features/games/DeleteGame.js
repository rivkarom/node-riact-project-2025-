import { Button } from 'primereact/button';
import React, { useEffect, useRef } from "react";
import { useDeleteGameMutation } from "./gamesApiSlice"
import { Toast } from 'primereact/toast';
const DeleteGame = ({ id }) => {
    const toast = useRef(null);

    const [deleteFunc, { isSuccess }] = useDeleteGameMutation()
    useEffect(() => {
        if (isSuccess)
            toast.current.show({ severity: 'error', summary: '', detail: 'המשחק נמחק בהצלחה!', life: 4000 });
    }, [isSuccess])
    return (
        <>
            <Toast ref={toast} />
            <Button label="מחק משחק" icon="pi pi-trash" onClick={() => { deleteFunc(id) }} className="btn" id="delBtn"/>
        </>)
}
export default DeleteGame;