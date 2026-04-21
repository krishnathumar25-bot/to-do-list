import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import Task from './TodoSchema.js'

try {
await mongoose.connect("mongodb://localhost:27017/todoList")
}catch(e){
    console.log(e)
}

const app = express()
const port = 5000

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))


app.get('/tasks', async (req, res) => {
  try{
    const tasks = await Task.find();
    res.status(200).json(tasks);
  }catch(err){
    res.status(500).json({error:err.message})
  }
})

app.post('/tasks',async (req,res)=>{
    console.log(req.body);
    try{
        const data= req.body

        const newTask = await Task.create({...data});
        res.status(201).json(newTask)
    }catch(err){
        console.log(err)
        res.status(500).json({ error: err.message })
    }
})

app.patch('/tasks/:id', async (req, res) => {
  try {
    const data = req.body;
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, {
      ...data}, { returnDocument: 'after' });
    res.status(200).json(updatedTask)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/tasks/:id",async (req,res)=>{
  try{
    const {id}= req.params;
    await Task.findByIdAndDelete(id);
    
  }catch(err){
    res.json(500).json({error:err.message})
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
