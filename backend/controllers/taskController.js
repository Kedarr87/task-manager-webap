const Task = require("../models/tasks")


exports.createTask = async(req,res) => {
    try {
        
        const {title, description, status}= req.body

        const task = await Task.create({
            title,
            description,
            status,
            user: req.user,
        })


        return res.status(201).json(task)

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


exports.getTasks = async(req,res) => {
    try {
        
        const tasks = await Task.find({user: req.user}).sort({createdAt: -1})

        return res.status(200).json(tasks)

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


exports.updateTask = async(req,res) => {
    try {
        
        const updated = await Task.findOneAndUpdate({
            _id: req.params.id,
            user: req.user,
        },req.body, {new: true})

        if(!updated){
            return res.status(404).json({ message: "Task not found" })
        }

        return res.status(200).json(updated)

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


exports.deleteTask = async(req,res) => {
    try {
        
        const deleted = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user,
        })

        if(!deleted){
            return res.status(404).json({ message: "Task not found" })
        }

        return res.status(200).json({ message: "Task deleted successfully" })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}
