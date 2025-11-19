const { getUser, getAllUsers } = require("../controllers/userController")


const router = require("express").Router()


router.get("/getUser/:id", getUser)
router.get("/getAllUsers", getAllUsers)


module.exports = router