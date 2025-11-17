
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import { useLoginMutation } from "./authApiSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"
import { setToken } from '../auth/authSlice'

const Login = () => {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')

    const [loginFunc, { isSuccess:isSuccess2, data, isError, error }] = useLoginMutation()

    const navigate = useNavigate()

    const login = () => {
        if (!userName || !password)
            alert("כל השדות הם שדות חובה!")
        else 
            loginFunc({ userName, password })  
    }
    const dispatch = useDispatch()

    useEffect(() => {
        if (isSuccess2 && data && data.token) {
            dispatch(setToken(data));
            navigate('/');
        }
        if (isError) {
            if (error)
                alert("לא מורשה!")
        }

    }, [isSuccess2,isError, data, dispatch, navigate]);

    return (
        <div className="card flex flex-column align-items-center gap-3 p-4" id="login">
            <FloatLabel>
                <InputText id="userName" value={userName} onChange={(e) => setUserName(e.target.value)} className="i1" />
                <label htmlFor="userName" className="l1">שם משתמש</label>
            </FloatLabel>
            <FloatLabel>
            <InputText id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="i1"/>
                <label htmlFor="p" className="l1">סיסמא</label>
            </FloatLabel>
            <Button onClick={login} label="התחברות" className="btn" />
        </div>
    )
}
export default Login
