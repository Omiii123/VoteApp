import React from "react";
import { useState } from "react";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function Vote() {

    let [Email,setEmail] = useState("");
    let [PartyName,setPartyName] =useState("");
    let [Password,setPassword] = useState("");

     const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    try {
      const response = await axios.post("http://localhost:8080/addParticipant", {
        Email,
        PartyName,
        Password
      });

    //   console.log(response.data); // see backend response
      

      navigate("/showAdmin");
      // Clear form if needed
      setEmail("");
      setPartyName("");
      setPassword("");

       alert("Participant added successfully!");

    } catch (err) {
      console.error(err);
    //   alert("Error adding participant");
    } 
  };

    return (
        <div className="container">
            <div className="row">
                <div className="col-12 text-center mt-4">
                    <h1>Sign Up For Participate In Elections</h1>
                
                    <form  onSubmit={handleSubmit}>
                    <div className="row justify-content-center mt-3">
                        <label className="col-auto col-form-label">Email:</label>
                        <div className="col-4">
                            <input type="email" className="form-control"  placeholder="Type email" value={Email} onChange={(el)=> setEmail(el.target.value)} required />
                        </div>
                    </div>

                     <div className="row justify-content-center mt-3">
                        <label className="col-auto col-form-label">Party Name:</label>
                        <div className="col-4">
                            <input type="text" className="form-control "  placeholder="Type Party Name" value={PartyName} onChange={(el)=> setPartyName(el.target.value)} required />
                        </div>
                    </div>

                     <div className="row justify-content-center mt-3">
                        <label className="col-auto col-form-label">Password:</label>
                        <div className="col-4">
                            <input type="password" className="form-control "  placeholder="Type password" value={Password} onChange={(el)=> setPassword(el.target.value)}required />
                        </div>
                    </div>
                         
                         <div className="row justify-content-center mt-3">
                            <div  className="col-4">
                                 <button type="submit" className="btn btn-primary">Participate</button>
                            </div>  
                          </div>

                </form>

                </div>
            </div>
        </div>
    )
}