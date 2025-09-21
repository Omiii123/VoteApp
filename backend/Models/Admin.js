const mongoose = require("mongoose");

const adminSchema = mongoose.Schema({
    Name:String,
    Email:String,
    Password:String,
    Candidates:[
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Participants"   // <-- reference to your Candidate collection
      }
    ]
});

module.exports = mongoose.model("Admin", adminSchema);
