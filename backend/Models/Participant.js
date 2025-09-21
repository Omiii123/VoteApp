const mongoose = require("mongoose");

const ParticipantSchema = mongoose.Schema({
    Email : String,
    PartyName : String,
    Password : Number,
    Count : {
        type: Number,
        default: 0
    }
});

const Participants = mongoose.model("Participants",ParticipantSchema);

module.exports = Participants;