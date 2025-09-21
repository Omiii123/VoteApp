import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function VoteResult() {
    const location = useLocation();
    const navigate = useNavigate();

    const initialCandidates = Array.isArray(location.state?.candidates)
        ? location.state.candidates
        : [];

    const [candidates, setCandidates] = useState(initialCandidates);

    useEffect(() => {
        // if candidates not passed from EntryPage, fetch directly
        if (candidates.length === 0) {
            axios
                .get("http://localhost:8080/voteResult")
                .then((res) => {
                    if (res.data.goToVote) {
                        setCandidates(res.data.candidates);
                    }
                })
                .catch((err) => console.error("Error fetching candidates:", err));
        }
    }, [candidates]);

    let gotoMainPage = () => {
        navigate("/");
    }



    return (

        
        <div className="container">
            <div className="row ">
                {candidates.map((el) => (
                    <div className="col-6 mb-3" key={el._id}>
                        <div className="card shadow mt-3">
                            <div className="card-body text-center">
                                <h5 className="card-title">Party Name : {el.PartyName}</h5>
                                <p className="card-text">Total Voting Count : {el.Count}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div>
                <button className="btn btn-primary"  style={{ width: "20%",marginLeft:"32rem" }} onClick={gotoMainPage}>Goto Main Page</button>

            </div>
        </div>

        
    );



}