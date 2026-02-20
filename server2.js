const express = require("express")
const app = express();

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Sunny",
    course: "python"
  },

  {
    id: 2,
    name: "Bharat",
    course:'cyber security'
  }
]

const PORT =  5001;

//Health check 
app.get("/" , (req , res) => {
  res.send("Server Working");
})

//get all students
app.get("/students" , (req,res)=>{
  res.json(students);
});

//insert student
app.post("/students", (req, res)=> {
  const expectedId  = students.length + 1;

  if(req.body.id !== expectedId){
    return res.status(400).json({
      error : `Invalid id. Expected id: ${expectedId}`
    })
  }

  students.push(req.body);
  res.status(201).json(req.body)
})

//Delete Student 
app.delete("/students/:id",(req,res) => {
  const id = Number(req.params.id);
  students = students.filter(s => s.id !== id)
  res.json(students);
})

//Update Student 
app.put("/students/:id", (req,res)=> {
  const id = Number(req.params.id);

  students = students.map(s =>
    s.id === id ? {...s, ...req.body} : s
  );

  res.json({
    messae: "User Updated "
  })
})

app.listen(PORT , ()=> {
  console.log(`Server is running on port ${PORT}`);
})