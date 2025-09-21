const express = require("express");
const cors = require("cors");                //for accessing react page via node.js 
const app = express();
const mongoose = require("mongoose");
const Participant = require("./Models/Participant");  //Participant DB
const Admin = require("./Models/Admin");               //Admin DB
const User = require("./Models/User");                //User DB



app.use(cors());
app.use(express.json()); // parse JSON bodies

main().then((res) => { console.log("database conected") }).catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://localhost:27017/ElectionDB");

}




app.get("/", (req, res) => {      //got to Main Page
    res.json({ goToVote: true });
});


app.get("/paricipant", (req, res) => {      //goto vote page
    // console.log("triger");
    res.json({ goToVote: true });
})

app.get("/admin", (req, res) => {     //goto admin page
    res.json({ goToVote: true });
})

app.get("/voteResult", async (req, res) => {   //goto vote result page
    try {
        let allParticipant = await Participant.find(); // fetch all
        return res.json({

            goToVote: true,
            candidates: allParticipant
        }); // send to frontend
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
    // res.json({ goToVote: true });
});





app.post("/addParticipant", async (req, res) => {     //here adding Candiate want Participants
    let { Email: email, PartyName: party, Password: pass } = req.body;
    let participant1 = new Participant({
        Email: email,
        PartyName: party,
        Password: pass
    });

    await participant1.save();

    res.redirect("/");
});



app.post("/addVote/:id", async (req, res) => {         //here we adding vote counte after check user already vote or not
    try {
        const { userId } = req.body;
        const { id } = req.params;

        // Find user.isVote is true or not
        const user = await User.findById(userId).select("isVoted");

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (user.isVoted === true) {
            return res.status(400).json({ success: false, message: "You already voted" });
        }

        // Increment candidate vote
        const updatedCandidate = await Participant.findByIdAndUpdate(
            id,
            { $inc: { Count: 1 } },
            { new: true }
        );

        // Update user status
        await User.findByIdAndUpdate(userId, { isVoted: true });

        return res.json({ success: true, message: "Vote submitted", candidate: updatedCandidate });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});




app.post("/takeVote", async (req, res) => {      //goto take vote page
    try {
        let allParticipant = await Participant.find(); // fetch all
        const { userId } = req.body;

        res.json({

            goToVote: true,
            candidates: allParticipant, userId
        }); // send to frontend
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/addAdmin", async (req, res) => {      //adding Admin  data
    try {

        const adminExists = await Admin.exists({});
        if (adminExists) {
            return res.status(400).json({
                success: false,
                message: "Admin is already present. Cannot add more than 1 Admin."
            });
        }


        const { Name: name, Email: email, Password: pass } = req.body;

        // 1. Get all Participant  (only _id field)
        const ParticipantIndividual = await Participant.find({}, "_id");

        // 2. Extract just the IDs into an array
        const candidateIds = ParticipantIndividual.map(p => p._id);

        const admin1 = new Admin({
            Name: name,
            Email: email,
            Password: pass,
            Candidates: candidateIds
        });

        await admin1.save();
        console.log("📩 Incoming Admin data:", req.body);

        res.json({ success: true, message: "My Admin saved successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }

});

app.post("/logAdmin", async (req, res) => {     //for login Admin
    try {

        let { Name } = req.body;
        console.log(Name);
        const admin = await Admin.findOne({ Name: Name });
        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        res.json({ success: true, message: "Admin login successful" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }

});

app.delete("/delete/:id", async (req, res) => {     //delete Participant with admin database
    try {
        let { id } = req.params;



        await Admin.updateMany(
            { Candidates: id },              // find all admins who reference this candidate
            { $pull: { Candidates: id } }    // remove the id from array
        );

        await Participants.findByIdAndDelete(id);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
    }

});

app.get("/LogOut", async (req, res) => {               //LogOut Admin
    try {
        await Admin.deleteMany({});   // removes  in Admin collection
        res.json({ success: true, message: " admins deleted successfully" });
    } catch (err) {
        console.error(err);
    }
});


app.post("/showVotePage", async (req, res) => {             //SignUp USer
    try {
        let { UserName: name, UserEmail: email, UserPassword: pass } = req.body;

        let user1 = new User({
            Name: name,
            Email: email,
            Password: pass,
            isVoted: false
        });

        let savedUser = await user1.save();
        res.json({ success: true, message: "User saved successfully", userId: savedUser._id });

    } catch (err) {
        console.log(err);
    }
});



app.listen(8080, () => {
    console.log("your server is start");
});

