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
         unique: true,
         sparse: true
    },
    password: {
        type: String,
         required: [true, 'Password is Required'],
         minLength: 8,
         select: false
    },
    role: {
        type: String,
        enum: ['customer', 'vendor', 'admin'],
        default: 'customer',   
    },
    isEmailVerified: {
        type: Boolean,
        default:false
    },
    refreshToken: [{
        token: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
       createdAt: {
            type: Date,
            default: Date.now
        }
},{timestamps: true})


userSchema.pre('save', async function(next){
    if(!this.isModified('password'))
        return next()
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
    next()
})

userSchema.methods.comparePassword = async function(candidatePassword){
     return await bcrypt.compare(candidatePassword, this.password)
}
module.exports = mongoose.model('User', userSchema);