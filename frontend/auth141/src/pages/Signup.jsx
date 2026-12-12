import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import {ToastContainer,toast }from "react-toastify";

export default function Signup(){

    const navigate =  useNavigate();
    const [inputValues, setInputValues] = useState({
        username:"",
        email:"",
        password:""
    });

    const handleOnchange=(e)=>{
        const {name,value}=e.target;
        setInputValues({
            ...inputValues,
            [name]:value
        });
    }

     const handleError = (err) =>
      toast.error(err, {
      position: "bottom-left",
    });
    const handleSuccess = (msg) =>
      toast.success(msg, {
      position: "bottom-right",
    });

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
           const {data} = await axios.post(
            "http://localhost:3000/api/auth/register", 
            {...inputValues},
            {withCredentials: true}
        );

        handleSuccess(data.message);

        // setInputValues({
        //     username: "",
        //     email: "",
        //     password: ""
        // });

        setTimeout(() => {
            navigate("/");
        }, 1000);

        }catch (err) {
            console.log("Error:", err.message);
            console.log("Backend response:", err.response?.data);

            handleError(
                err.response?.data?.message || err.message
            );
        }
        setInputValues({
            ...inputValues,
            username:"",
            email:"",
            password:""
        });
    }

    return (
        <div className="form_container">
            <h2>SignUp Account</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" name="username" value={inputValues.username} onChange={handleOnchange} />
                <input type="text" placeholder="Email" name="email" value={inputValues.email} onChange={handleOnchange}  />
                <input type="text" placeholder="Password" name="password" value={inputValues.password}  onChange={handleOnchange} />
                <button>submit</button>
            </form>
            <ToastContainer />
        </div>
    )
}