import useState from "react";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import {ToastContainer,toast }from "react-toastify";

export default function Signup(){

    const navigate =  useNavigate();
    const [inputValues, setInputValues] = useState({
        name:"",
        email:"",
        password:""
    });

    return (
        <div className="form_container">
            <h2>SignUp Account</h2>
            <form>
                <input type="text" placeholder="Name" name="name" value={inputValues.name} onChange={(e)=>setInputValues(pre=>{return { ...pre, name: e.target.value }})} />
                <input type="email" placeholder="Email" name="email" />
                <input type="password" placeholder="Password" name="password" />
            </form>
        </div>
    )
}