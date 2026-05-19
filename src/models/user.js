const mongoose = require('mongoose')
const {Schema} = mongoose
const bcrypt = require('bcryptjs')

const userSchema = new Schema ({
    name: {
        type: String,
        required: [true, 'Name is Required'],
        trim: true,
        minLength: 3
    },
    email: {
         type: String,
         required: [true, 'Email is Required'],
         unique: true,
         lowercase: true ,
         trim: true
    },
    phoneNumber: {
         type: String,
    }
})