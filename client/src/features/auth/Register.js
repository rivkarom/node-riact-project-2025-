
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from 'primereact/password';
import { useRegisterMutation } from "./authApiSlice";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom"


const Register = () => {
    const [userName, setuserName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const [registerFunc, { isSuccess, data, isError }] = useRegisterMutation()


    const navigate = useNavigate()

    const register = () => {
        if (!userName || !password || !email)
            alert("כל השדות הם שדות חובה!")
        else
        registerFunc({ userName, password, email })
    }

    useEffect(() => {
        if (isSuccess) {
            alert(` שלום ${userName} ! נרשמת בהצלחה לאתר בית הצעצוע! `)
            navigate('/login')
            console.log(data)
        }
    }, [isSuccess])

    useEffect(()=>{
        if(isError)
            alert("שגיאה: אחד או יותר מהנתונים שהכנסת לא חוקי!")
    },[isError])

    return (
        <div className="card flex flex-column align-items-center gap-3 p-4" id="d1">
            <FloatLabel>
                <InputText id="userName" value={userName} onChange={(e) => setuserName(e.target.value)} className="i1" />
                <label htmlFor="userName" className="l1">שם משתמש</label>
            </FloatLabel>
            <FloatLabel>
                <Password id="p" value={password} onChange={(e) => setPassword(e.target.value)} className="i1" />
                <label htmlFor="p" className="l1">סיסמא</label>
            </FloatLabel>
            <FloatLabel>
                <InputText id="email" value={email} type="email" onChange={(e) => setEmail(e.target.value)} className="i1" />
                <label htmlFor="email" className="l1">כתובת דואר אלקטרוני</label>
            </FloatLabel>
            <Button onClick={register} label="הרשמה לאתר" className="btn"/>
        </div>
    )
}


export default Register