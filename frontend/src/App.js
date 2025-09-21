import React from "react";
import { Routes, Route } from "react-router-dom";
import EntryPage from "./EntryPage";
import Vote from "./Vote";
import Admin from "./Admin";
import VoteResult from "./VoteResult";
import TakeVote from "./TakeVote";
import ShowAdmin from "./ShowAdmin";
import HomePage from "./HomePage";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <div
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1603032813605-2c91e257e2ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh",   // full viewport height
        width: "100%",        // full width
      }}
    >
      <Routes>
        < Route path="/" element={<HomePage />} />
        <Route path="/entryPage" element={<EntryPage />} />
        <Route path="/vote" element={<Vote />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/voteResult" element={<VoteResult />} />
        <Route path="/takeVote" element={<TakeVote />} />
        {/* <Route path="/admindata" element={<AdminData />} /> */}
        <Route path="/showAdmin" element={<ShowAdmin />} />
      </Routes>
    </div>
  );
}

export default App;
