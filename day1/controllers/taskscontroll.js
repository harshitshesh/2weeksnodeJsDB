const tasksdata = require("../data/tasksdata");



exports.createtask= (req,res)=>{


    const {title,description,status} = req.body;

    if(!title){
        return res.status(400).json({msg:"Title req"})

    }


    const newtask = {

        id: Date.now(),
        title,
        description: description || "",
        status: status || "pending",
    }

 tasksdata.push(newtask)

 res.status(201).json(newtask)
}


exports.getalltasks= (req,res) =>{
    res.status(200).json(tasksdata)
}


exports.gettaskid = (req,res)=>{
    const id = Number(req.params.id);

    const task = tasksdata.find((t)=> t.id == id);

    if(!task){
        return res.status(404).json({msg:"task not find"})

    }

    res.status(200).json(task)
}


exports.updatetask = (req,res)=>{


    const id = Number(req.params.id)

    const index = tasksdata.findIndex((t)=> t.id == id)

    if(index === -1){
        return res.status(404).json({msg:"task not updated "})

    }

    tasksdata[index]=  {
        ...tasksdata[index],

        ...req.body,
    }

    res.status(200).json(tasksdata[index])



}


exports.deletetask = (req,res) =>{

    const id = Number(req.params.id);

    const index = tasksdata.findIndex((t)=> t.id == id)

    if(index == -1){
        return res.status(404).json({msg:'task not find'})

    }

    tasksdata.splice(index,1)

    res.status(200).json({msg:"task deleted"})
}







