const {db }= require("../config/firebase")

const createtask = async (req,res) => {
    const {title,description,assignedto,deadline,priority}=req.body;
   const task= await db.collection("tasks").add({
        title,
        description,
        assignedto,
        deadline,
        priority,
        status:"pending",
         createdat:new Date()

    })
    res.json({
        message:"task created succesfully",
        taskId:task.id
    })

}
const gettasks= async (req,res) => {
    const tasks=await db.collection("tasks").get()
    tasks.docs.map((doc) => ({
           id:doc.id,
           ...doc.data()
    }));
    res.json(tasks)
}


const updatetaskstatus = async (req,res) => {
    // extract the id parameter from the route
    const { uid } = req.body;
    const { status } = req.body;

    // ensure we got an id
    if (!uid) {
        return res.status(400).json({ error: "missing task id" });
    }

    await db.collection("tasks").doc(uid).update({
        status: status
    });

    res.json({
        message: "task status updated successfully"
    });

}



module.exports={createtask,gettasks,updatetaskstatus}

