const express = require('express');
const app = express();
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Task Management API is running!');
});

let tasks=[
{
    id:1,
    title:"Learn NOde.js",
    description:"Complete Node.js basics"
},
{
    id:2,
    title:"Learn Express.js",
    description:"Understand Express framework"
}
] ;

//Get all Tasks
app.get('/tasks',(req,res)=>{
    res.status(200).json(tasks);
});
//Get All Tasks by id
app.get('/tasks/:id',(req,res)=>{

    const id= parseInt(req.params.id);
    const task =tasks.find(t =>t.id===id);

    if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
    }
    res.status(200).json(task);

})

//create new task
app.post('/tasks',(req,res)=>{
    const{title,description}=req.body;

    if(!title|| !description){
        return res.status(400).json({
            message:"Title and Description are required"
        });
    }
    const newTask ={
        id:tasks.length+1,
        title:title,
        description:description
    };
    tasks.push(newTask);
    res.status(201).json({
        message:"Task created successfully",
        task:newTask
    });
})

//Update task by ID
app.put('/tasks/:id',(req,res)=>{
    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id ===id);
    if(!task){
        return res.status(404).json({
            message:"Task not found"
        });
    }

    const {title,description}=req.body;
    if(!title || !description){
        return res.status(400).json({
            message:"Title and description are required"
        });
        
    }

    task.title =title;
    task.description=description;

    res.status(200).json({
        message:"Task updated successfully",
        task:task
    });
})

//Delete task by id
app.delete('/tasks/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t =>t.id ===id);

    if(taskIndex ===-1){
        return res.status(404).json({
            message:"Task not found"
        });
    }
    tasks.splice(taskIndex,1);
    res.status(200).json({
        message:"Task deleted successfully"
    });
});

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});