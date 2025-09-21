import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ShowAdmin() {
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

    let Delete = async (e, id) => {     
        e.preventDefault();
        try {
            const res = await axios.delete(`http://localhost:8080/delete/${id}`);
            if (res.data.success) {
                // Remove deleted candidate from state
                setCandidates(prev => prev.filter(c => c._id !== id));
                alert("Candidate deleted successfully!");
            } else {
                alert("Failed to delete candidate");
            }
        } catch (err) {
            console.error("Error deleting candidate:", err);
            alert("Something went wrong while deleting");
        }
    };


    let CreateParticipant = () => {
        axios.get("http://localhost:8080/paricipant")
            .then((res) => {
                if (res.data.goToVote) {
                    navigate("/vote");
                } else {
                    alert("can not got to admin page");
                }
            }).catch((err) => console.error(err));
        // console.log("triger");
    }

    let gotoMainPage = () => {
        navigate("/");
    }



    return (
       
        <div className="container ">
            <div className="row ">
                {candidates.map((el) => (
                    <div className="col-6 mb-3" key={el._id}>
                        <div className="card shadow mt-4">
                            <div className="card-body text-center">
                                <h5 className="card-title">Party Name : {el.PartyName}</h5>
                                <p className="card-text">Total Voting Count : {el.Count}</p>
                                <button className="btn btn-danger" onClick={(e) => Delete(e, el._id)}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="d-flex justify-content-center gap-3 mt-4">
                <button className="btn btn-primary" onClick={CreateParticipant}>
                    Add Candidate
                </button>

                <button className="btn btn-primary" onClick={gotoMainPage}>
                    Goto Main Page
                </button>
            </div>

        </div>

       
    );




}