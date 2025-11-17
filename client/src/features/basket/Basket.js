import React, { useEffect, useRef } from "react";
import { useAddGameToBasketMutation, useDeleteBasketMutation, useDeleteComleteGameMutation, useGetBasketByUserIdQuery, useRemoveGameFromBasketMutation } from "./basketApiSlice"
import useAuth from "../auth/useAuth";
import { Button } from 'primereact/button';
import { DataScroller } from 'primereact/datascroller';
import { Toast } from 'primereact/toast';


const Basket = () => {
    const toast = useRef(null);
    const [objToken] = useAuth();

    const { data: basket = {} } = useGetBasketByUserIdQuery(objToken?.id)
    const [deleteBasket, { isSuccess: isSuccess2 }] = useDeleteBasketMutation()
    const [addGame, { isSuccess: isSuccess1 }] = useAddGameToBasketMutation()
    const [removeGame, { isSuccess: isSuccess4 }] = useRemoveGameFromBasketMutation()
    const [delGame, { isSuccess: isSuccess3 }] = useDeleteComleteGameMutation()


    useEffect(() => {
        if (isSuccess2) {
            toast.current.show({ severity: 'info', summary: '!סל הקניות שלך נמחק בהצלחה', detail: '', life: 3000 });
        }
    }, [isSuccess2])

    useEffect(() => {
        if (isSuccess1) {
            toast.current.show({ severity: 'success', summary: 'המשחק נוסף', detail: '!לסל הקניות שלך', life: 3000 });
        }
    }, [isSuccess1])

    useEffect(() => {
        if (isSuccess3)
            toast.current.show({ severity: 'info', summary: 'המשחק הוסר בהצלחה', detail: '!מסל הקניות שלך', life: 3000 });
    }, [isSuccess3])

    useEffect(() => {
        if (isSuccess4)
            toast.current.show({ severity: 'error', summary: 'המשחק הוסר', detail: '!מסל הקניות שלך', life: 3000 });
    }, [isSuccess4])

    const deleteFunc = () => {
        deleteBasket(basket._id)
    }

    const itemTemplate = (game) => {
        {
            let showMinus = game.quantity === 1 ? true : false;
            return (
                <div className="col-12" id="dd">
                    <div className="flex flex-column xl:flex-row xl:align-items-start p-4 gap-4" id="dPink">
                        <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`./${game.gameId?.image}.png`} alt={game.gameId?.name} />
                        <div className="flex flex-column lg:flex-row justify-content-between align-items-center xl:align-items-start lg:flex-1 gap-4">
                            <div className="flex flex-column align-items-center lg:align-items-start gap-3">
                                <div className="flex flex-column gap-1">
                                    <div className="text-2xl font-bold text-900">{game.gameId?.name}</div>
                                </div>
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag product-category-icon"></i>
                                    <span>ליחידה ₪{game.gameId?.price}</span><br />
                                    <div id="d6">
                                        <Button className="btn" disabled={showMinus} label="-" onClick={() => { removeGame({ gameId: game?.gameId._id, quantity: 1 }) }} />
                                        <span className="font-bold text-900" id="s1">{game?.quantity}</span>
                                        <Button className="btn" label="+" onClick={() => { addGame({ gameId: game?.gameId._id, quantity: 1 }) }} />
                                    </div>
                                </span>
                            </div>
                            <div className="flex flex-row lg:flex-column align-items-center lg:align-items-end gap-4 lg:gap-2">
                                <span className="font-bold text-900">₪{(game.gameId?.price) * game?.quantity}</span><br />
                                <Button className="btn" label="" icon="pi pi-trash" onClick={() => { delGame({ gameId: game.gameId?._id }) }} />
                            </div>
                        </div>
                    </div>
                </div>
            );
        };
    }

    return (
        <div className="card"  style={{ width: "1050px", backgroundColor: "transparent", marginLeft: "20%" }}>
            <Toast ref={toast} />
            {basket?._id && <DataScroller value={basket?.games} itemTemplate={itemTemplate} rows={5} inline scrollHeight="390px" header="סל הקניות שלי" />}
            {basket?._id && <h1>final price: {basket?.finalPrice}</h1>}
            {basket?._id && <Button className="btn" label="מחיקת הסל שלי" icon="pi pi-trash" onClick={deleteFunc} />}
            {!basket && <h2>לא נמצא סל קניות למשתמש הנוכחי</h2>}
        </div>
    )
}
export default Basket

