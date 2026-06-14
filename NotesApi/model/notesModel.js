const mongoose  = require('mongoose');

const notesSchema = new mongoose.Schema(
        {
            title : String,
            content : String
        },
);

const NOTES = mongoose.model("Notes" ,  notesSchema);
module.exports = NOTES;