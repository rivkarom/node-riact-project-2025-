import apiSlice from "../../app/apiSlice";

const authApiSlice = apiSlice.injectEndpoints({
    endpoints:(build)=>({
        register:build.mutation({
            query:(registerUser)=>({
                url:'/api/users/register',
                method:"POST",
                body:registerUser
            })
        }),
        login: build.mutation({
            query:(loginData)=>({
                url:'/api/users/login',
                method:"POST",
                body:loginData
            })
        })
    })
})
export const {useRegisterMutation,useLoginMutation} = authApiSlice