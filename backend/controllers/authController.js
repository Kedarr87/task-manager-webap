const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Joi = require("joi")


const registerSchema = Joi.object({
    name:Joi.string().min(3).required(),
    lastName:Joi.string().min(3).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(5).required(),
})

exports.register = async(req ,res) => {
    try {

        const { error } = registerSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const {name, lastName , email , password} = req.body

        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message: "User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            name,
            lastName,
            email,
            password: hashedPassword,
        })

        return res.status(201).json({message: "User registered successfully!"})

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

exports.login = async(req,res) => {
    try {

        const {email, password} = req.body

        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Invalid email or password"})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"})
        }
        
        const token = jwt.sign({
            id: user._id,
        },process.env.JWT_SECRET, {
            expiresIn: "5d"
        })

        res.status(200).json({message:"Login successfull", token, user:{id: user._id, name:user.name, lastName: user.lastName, email: user.email}})

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}