import React from "react";
import { useState } from "react";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useNavigate } from "react-router-dom";
import axios from "axios";



export default function HomePage() {


    let navigate = useNavigate();

    let [Name, setName] = useState("");     //Admin Sign for
    let [Email, setEmail] = useState("");
    let [Password, setPassword] = useState("");

    let [LogName, setLogName] = useState("");    //Admin Login for

    let addAdminData = async (e) => {
        e.preventDefault();
        try {
            let res = await axios.post("http://localhost:8080/addAdmin", {
                Name, Email, Password
            });

            if (res.data.success) navigate("/showAdmin");
            // Clear form if needed
            setName("");
            setEmail("");
            setPassword("");

            alert("Admin added successfully!");
        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong");
        }
    }

    let logAdmin = async (e) => {
        e.preventDefault();
        try {
            let res = await axios.post("http://localhost:8080/logAdmin", { Name: LogName });

            if (res.data.success) navigate("/showAdmin");
            // Clear form if needed
            setLogName("");
            alert("Admin Login successfully!");

        } catch (err) {
            console.error(err);
        }
    }

    let LogOut = async () => {
        try {
            let res = await axios.get("http://localhost:8080/LogOut");

            if (res.data.success) {
                alert("Admin LogOut successfully!");
            }

             setName("");
            setEmail("");
            setPassword("");

            alert("User added successfully!");

        } catch (err) {
            console.error(err);
        }

    }


    let [UserName, setUserName] = useState("");    //user signUp for
    let [UserEmail, setUserEmail] = useState("");
    let [UserPassword, setUserPass] = useState("");

    let gotovotePage = async (e) => {
        e.preventDefault();
        try {
           let res = (await axios.post("http://localhost:8080/showVotePage", { UserName, UserEmail, UserPassword }));
           if(res.data.success){
             navigate("/entryPage", { state: { userId: res.data.userId } });

             setUserName("");
             setUserEmail("");
             setUserPass("");

           }else{
             console.log("not Added Voter");
           }

        } catch(err) {
            console.error(err);
        }
    }


    return (
        <div className="container">
            <div className="row">
                <div className="col-6 mt-4">
                    <h1>Sign Up For User</h1>
                    <form onSubmit={gotovotePage}>
                        <div className="mb-3">
                            <label className="form-label">Name:</label>
                            <input type="text" className="form-control" placeholder="Enter Name" value={UserName} onChange={(e)=>{setUserName(e.target.value)}} />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email:</label>
                            <input type="email" className="form-control" placeholder="Enter Email" value={UserEmail} onChange={(e)=>{setUserEmail(e.target.value)}} />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password:</label>
                            <input type="password" className="form-control" placeholder="Enter Password" value={UserPassword} onChange={(e)=>{setUserPass(e.target.value)}} />
                        </div>

                        <button type="submit" className="btn btn-primary">SignUp</button>
                    </form>


                </div>
                <div className="col-6 mt-4">
                    {/* Admin SignUp */}
                    <h2 className="text-center">Sign Up For Admin</h2>
                    <form onSubmit={addAdminData}>
                        <div className="mb-3">
                            <label className="form-label">Name:</label>
                            <input
                                className="form-control"
                                placeholder="Type Name"
                                value={Name}
                                onChange={(el) => setName(el.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email:</label>
                            <input
                                className="form-control"
                                placeholder="Type Email"
                                value={Email}
                                onChange={(el) => setEmail(el.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password:</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Type Password"
                                value={Password}
                                onChange={(el) => setPassword(el.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-10">
                            SignUp
                        </button>
                    </form>

                    <hr className="my-4" />

                    {/* Admin Login */}
                    <h2 className="text-center">Admin Login</h2>
                    <form onSubmit={logAdmin}>
                        <div className="mb-3">
                            <label className="form-label">Name:</label>
                            <input
                                className="form-control"
                                placeholder="Type Your Name"
                                value={LogName}
                                onChange={(ele) => setLogName(ele.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-10">
                            LogIn
                        </button>
                    </form>

                    {/* <button className="btn btn-warning w-100 mt-2" onClick={gotoMainPage}>
                        Go To MainPage
                    </button> */}
                    <button className="btn btn-danger w-10 mt-2" onClick={LogOut}>
                        LogOut
                    </button>
                </div>



            </div>
        </div>
    )
}