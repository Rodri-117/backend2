import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: { 
        type: String, 
        required: true 
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },

});

export const Student = mongoose.model('Student', studentSchema);