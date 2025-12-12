const express=require("express");
const app=express();
const todoarr=[
    {
        id:1,
        task:"create all APis",
        tags:["Nodejs","javascript"],
        status:"todo"
    },
     {
        id:2,
        task:"create all2 APis",
        tags:["Nodejs2"],
        status:"doing"
    },
     {
        id:3,
        task:"Plan Project1",
        tags:["javascript"],
        status:"done"
    }
]
app.use(express.json()); // ✅ REQUIRED
app.get("/",(req,res)=>{
res.send("this is a tasktrek project");
})
app.get("/todos",(req,res)=>{
res.json(todoarr)
})
app.get("/todos/:id",(req,res)=>{
    const todo=todoarr.find((a)=>a.id==req.params.id)
    res.json(todo);
})
app.post("/todos", (req, res) => {
  const { task, tags, status } = req.body;

  if (!task) return res.status(400).json({ message: "task required" });
  if (!tags) return res.status(400).json({ message: "tags required" });
  if (!status) return res.status(400).json({ message: "status required" });

  const newtodo = {
    id: todoarr.length ? todoarr[todoarr.length - 1].id + 1 : 1,
    task,
    tags,
    status
  };

  todoarr.push(newtodo);
  res.status(201).json(newtodo);
});

app.put("/todos/:id", (req, res) => {
  const id = req.params.id;
  const { task, tags, status } = req.body;

  const index = todoarr.findIndex(t => t.id == id);
  if (index === -1) {
    return res.status(404).json({ message: "Todo not found!" });
  }

  if (task) todoarr[index].task = task;
  if (tags) todoarr[index].tags = tags;
  if (status) todoarr[index].status = status;

  res.json(todoarr[index]);
});

app.delete("/todos/:id",(req,res)=>{
const id=req.params.id;

const todoid=todoarr.findIndex((t)=>t.id==id);
if(todoid==-1)
{
    return res.status(404).json({message:"Todo not found!"});
}

const deletedTodo = todoarr.splice(todoid, 1);

  res.json({
    message: "Todo deleted successfully",
    todo: deletedTodo[0]
  });
})
const PORT=process.env.PORT||3000
app.listen(PORT,()=>{
    console.log("server running on localhost3000")
})