const User = require("../models/user")


exports.getUser = async(req,res) => {
    try {

        const {id} = req.params

        const user = await User.findById(id).select("-password")

        if(!user){
            return res.status(400).json({message:"User not found"})
        }

        res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


exports.getAllUsers = async(req,res) => {
    try {

        const users = await User.find().select("-password")
        res.status(200).json(users)
        
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}