import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TakeVote() {
    const location = useLocation();
    const navigate = useNavigate();

    const initialCandidates = Array.isArray(location.state?.candidates) ? location.state.candidates : [];

    const [candidates, setCandidates] = useState(initialCandidates);

    useEffect(() => {
        if (candidates.length === 0) {
            axios
                .post("http://localhost:8080/takeVote", {
                    userId: location.state?.userId,   // send userId properly
                })
                .then((res) => {
                    if (res.data.goToVote) {
                        setCandidates(res.data.candidates);
                    }
                })
                .catch((err) => console.error("Error fetching candidates:", err));
        }
    }, [candidates, location.state?.userId]);


    let addVote = async (e, id) => {
        e.preventDefault();
        try {
            let res = await axios.post(`http://localhost:8080/addVote/${id}`, { userId: location.state.userId });
            alert(res.data.message || "Vote submitted");
        } catch (err) {
            // handle 400 error here
            if (err.response && err.response.data) {
                alert(err.response.data.message);
            } else {
                console.error(err);
            }
        }
    };


    let navi = () => {
        navigate("/");
    }



    return (
        <div style={{ marginLeft: "2rem" }}>
            <h1>Give Vote For Your Candidate</h1>


            {candidates.length > 0 ? (
                <div className="row">
                    <div className="col-6">
                        {candidates.map((c1, index) => (
                            <div className="col-12 col-sm-6 col-md-4 mb-3" key={index}>
                                <div className="card shadow-sm h-100">
                                    <div className="card-body text-center">
                                        <h5 className="card-title">{c1.PartyName}</h5>
                                        <button className="btn btn-primary btn-sm" onClick={(e) => addVote(e, c1._id)}>Vote</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <p>No candidate Available</p>
            )}

            <button onClick={navi} class="btn btn-success">Main Page</button>

        </div>
    )
}