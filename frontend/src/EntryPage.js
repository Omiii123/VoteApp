import React from 'react';
import './App.css';
// import  { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";


export default function EntryPage() {

    const navigate = useNavigate();

    const location = useLocation();
   const { userId } = location.state || {};


    let getResult = () => {
        axios.get("http://localhost:8080/voteResult")
            .then((res) => {
                if (res.data.goToVote) {
                    navigate("/voteResult");
                } else {
                    alert("can not go to Result page");
                }
            }).catch((err) => console.error(err));
    }

    let takeVote = () => {
        axios.post("http://localhost:8080/takeVote", { userId })
            .then((res) => {
                if (res.data.goToVote) {
                    navigate("/takeVote", { state: { candidates: res.data.candidates, userId } });
                }
            }).catch((err) => console.log(err));
    }


    return (
        <div>
            <div className='container'>
                <div className='row text-center'>
                    <h1 className='mt-4 mb-6'>Choose First Who You Are</h1>

                    <div className='col-6 text-center mt-4'>
                        <p>1. You Can Click This Button For See Election Result</p>
                    </div>
                    <div className='col-2 mt-4'>
                        <button type="button" className="btn btn-outline-primary mb-2" onClick={getResult}>
                            For Result
                        </button>
                    </div>


                    <div className='col-6 text-center mt-4'>
                        <p>2. For Votting Candidate</p>
                    </div>
                    <div className='col-2 mt-4'>
                        <button type="button" className="btn btn-outline-primary mb-2" onClick={takeVote}>
                            For Votting
                        </button>
                    </div>

                </div>
            </div>

        </div>

    )
}


