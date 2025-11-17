import apiSlice from "../../app/apiSlice";
const basketApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getBasketByUserId: build.query({
            query: (userId) => ({
                url: `/api/baskets/${userId}`
            }),
            providesTags: ["baskets"],
        }),
        addGameToBasket: build.mutation({
            query: (data) => ({
                url: "/api/baskets",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["baskets"]
        }),
        removeGameFromBasket: build.mutation({
            query: (data) => ({
                url: "/api/baskets",
                method: "PUT",
                body: data
            }),
            invalidatesTags: ["baskets"]
        }),
        deleteBasket: build.mutation({
            query: (id) => ({
                url: `/api/baskets/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["baskets"]
        }),
        deleteComleteGame:build.mutation({
            query: (gameId) => ({
                url: "/api/baskets/delGame",
                body: gameId,
                method: "PUT"
            }),
            invalidatesTags: ["baskets"],
        }),
    })
})
export const { useAddGameToBasketMutation, useRemoveGameFromBasketMutation, useDeleteBasketMutation, useAddBasketMutation, useGetBasketByUserIdQuery,useDeleteComleteGameMutation } = basketApiSlice