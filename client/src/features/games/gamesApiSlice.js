import apiSlice from "../../app/apiSlice";

const gameApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllGames: build.query({
            query: () =>({
                url: "/api/games"
            }),
            providesTags:["game"],
        }),
        addGame: build.mutation({
            query: (gameData) => ({
                url: "/api/games",
                method: "POST",
                body: gameData
            }),
            invalidatesTags:["game"]
        }),
        getGameById: build.query({
            query: (gameId) => ({
                url: `/api/games/${gameId}`,
                
            }),
            providesTags:["game"]
        }),
        deleteGame: build.mutation({
            query: (gameId) => ({
                url: `/api/games/${gameId}`,
                method: "DELETE",
            }),
            invalidatesTags:["game"]
        }),
        reduceAmountOfGame: build.query({
            query: (amount) => ({
                url: `/api/games`,
                method: "PUT",
                body: amount
            }),
            invalidatesTags:["game"]
        }),
        updateGame: build.mutation({
            query: (game) => ({
                url: `/api/games/${game.id}`,
                method: "PUT",
                body: game
            }),
            invalidatesTags:["game"]
        }),
    })
})

export const { useAddGameMutation , useDeleteGameMutation,useReduceAmountOfGameQuery,useGetGameByIdQuery,useGetAllGamesQuery,useUpdateGameMutation} = gameApiSlice