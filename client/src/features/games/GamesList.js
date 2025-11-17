import { useGetAllGamesQuery } from "./gamesApiSlice"
import UseAuth from "../auth/useAuth"
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
import { useEffect } from "react";
import DeleteGame from "./DeleteGame";
import { useAddGameToBasketMutation } from "../basket/basketApiSlice"
import UpdateGame from "./UpdateGame";
import React, { useRef } from 'react';
import { Toast } from 'primereact/toast';

const GameList = () => {
    const toast = useRef(null);
    const [addToBasket, { isSuccess: isSuccess2 }] = useAddGameToBasketMutation()
    const { data: games = [],} = useGetAllGamesQuery()

    useEffect(() => {
        if (isSuccess2)
            toast.current.show({ severity: 'success', summary: '!המשחק נוסף לסל הקניות שלך', detail: '', life: 3000 });
    }, [isSuccess2])

    const [tokenObj] = UseAuth()

    const gridItem = (game) => {
        return (
            <div id="d8">
                <Toast ref={toast} />
                <div>
                    <i className="pi pi-tag" id="i4"></i>
                </div>
                <div className="flex flex-column align-items-center gap-3 py-5" >
                    <img className="w-9 shadow-2 border-round" src={`./${game.image}.png` || `./${game.image}.jpg`} alt={game.name} />
                    <span className="text-2xl font-bold"> {game.name} </span><br/>
                    <span className="text-2xl font-semibold" id="sPrice" >₪{game.price}</span> 
                    {tokenObj?.role === "User" &&<Button icon="pi pi-shopping-cart"  className="btn" id="ba" onClick={() => { addToBasket({ gameId: game._id, quantity: 1 }) }}></Button>}
                </div>
                {tokenObj?.role === "Admin" && <DeleteGame  id={game._id} ></DeleteGame>}
                {tokenObj?.role === "Admin" && <UpdateGame  id={game._id}></UpdateGame>}
            </div>
        );
    };

    const itemTemplate = (game) => {
        if (!game) {
            return;
        }
        return gridItem(game)

    };
    const listTemplate = (games) => {
        return <div className="grid grid-nogutter" >{games.map((game, index) => itemTemplate(game, index))}</div>;
    };

    return (<>
        <DataView value={games} listTemplate={listTemplate} style={{display:"flex",flexWrap:"wrap"}}/>
    </>)
}
export default GameList