
const express = require("express")
const  tasksroute  = require("./routes/tasksroutes")

const cors = require('cors')

const app = express()
app.use(cors())




app.use(express.json())


app.use("/tasks",tasksroute);

module.exports = app