

const express = require("express")
const { getalltasks, createtask, gettaskid, updatetask, deletetask } = require("../controllers/taskscontroll")

const tasksroute = express.Router()


tasksroute.post("/",createtask)
tasksroute.get("/",getalltasks)

tasksroute.get('/:id',gettaskid);

tasksroute.put("/:id",updatetask)

tasksroute.delete("/:id",deletetask)

module.exports  = tasksroute