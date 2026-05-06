const express = require('express')
const app = express()
const port = 5000


app.use(express.json())

const movie=[
  {
    "id": 1,
    "title": "Inception",
    "description": "A skilled thief enters people's dreams to steal secrets and is given a chance to erase his past by planting an idea into someone's mind.",
    "img": "https://example.com/inception.jpg",
    "status": "Most Popular"
  },
  {
    "id": 2,
    "title": "The Dark Knight",
    "description": "Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos and forces the hero to confront his own limits.",
    "img": "https://example.com/dark-knight.jpg",
    "status": "Blockbuster"
  },
  {
    "id": 3,
    "title": "Interstellar",
    "description": "A group of astronauts travel through a wormhole in search of a new home for humanity as Earth becomes uninhabitable.",
    "img": "https://example.com/interstellar.jpg",
    "status": "Most Popular"
  },
  {
    "id": 4,
    "title": "Titanic",
    "description": "A love story unfolds between two passengers from different social classes aboard the ill-fated RMS Titanic.",
    "img": "https://example.com/titanic.jpg",
    "status": "All-Time Hit"
  },
  {
    "id": 5,
    "title": "Avengers: Endgame",
    "description": "The Avengers assemble once more to reverse the damage caused by Thanos and restore balance to the universe.",
    "img": "https://example.com/endgame.jpg",
    "status": "Blockbuster"
  },
  {
    "id": 6,
    "title": "The Shawshank Redemption",
    "description": "Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency.",
    "img": "https://example.com/shawshank.jpg",
    "status": "Classic"
  },
  {
    "id": 7,
    "title": "Forrest Gump",
    "description": "A kind-hearted man with a low IQ experiences extraordinary events in American history while pursuing his lifelong love.",
    "img": "https://example.com/forrest-gump.jpg",
    "status": "Classic"
  },
  {
    "id": 8,
    "title": "The Matrix",
    "description": "A hacker discovers reality is a simulation and joins a rebellion against machines controlling humanity.",
    "img": "https://example.com/matrix.jpg",
    "status": "Cult Favorite"
  }
]

const todo=[
  {
    "id": 1,
    "title": "Learn JavaScript Basics",
    "description": "Complete fundamental concepts of JavaScript including variables, functions, and loops.",
    "created_time": "2026-05-06T10:30:00Z",
    "status": "active"
  },
  {
    "id": 2,
    "title": "Build React Project",
    "description": "Create a small React application using components and hooks.",
    "created_time": "2026-05-05T14:15:00Z",
    "status": "pending"
  },
  {
    "id": 3,
    "title": "Fix Backend Errors",
    "description": "Resolve API and server issues in Node.js application.",
    "created_time": "2026-05-04T09:00:00Z",
    "status": "completed"
  },
  {
    "id": 4,
    "title": "Design UI Layout",
    "description": "Create responsive UI design using CSS and Tailwind.",
    "created_time": "2026-05-03T18:45:00Z",
    "status": "active"
  }
]

const task=[
  {
    "id": 1,
    "title": "Task 1",
    "description": "Complete task 1 work",
    "created_time": "2026-05-01T08:00:00Z",
    "status": "active"
  },
  {
    "id": 2,
    "title": "Task 2",
    "description": "Complete task 2 work",
    "created_time": "2026-05-01T09:00:00Z",
    "status": "pending"
  },
  {
    "id": 3,
    "title": "Task 3",
    "description": "Complete task 3 work",
    "created_time": "2026-05-01T10:00:00Z",
    "status": "completed"
  },
  {
    "id": 4,
    "title": "Task 4",
    "description": "Complete task 4 work",
    "created_time": "2026-05-01T11:00:00Z",
    "status": "active"
  },
  {
    "id": 5,
    "title": "Task 5",
    "description": "Complete task 5 work",
    "created_time": "2026-05-01T12:00:00Z",
    "status": "pending"
  },
  {
    "id": 6,
    "title": "Task 6",
    "description": "Complete task 6 work",
    "created_time": "2026-05-01T13:00:00Z",
    "status": "completed"
  },
  {
    "id": 7,
    "title": "Task 7",
    "description": "Complete task 7 work",
    "created_time": "2026-05-01T14:00:00Z",
    "status": "active"
  },
  {
    "id": 8,
    "title": "Task 8",
    "description": "Complete task 8 work",
    "created_time": "2026-05-01T15:00:00Z",
    "status": "pending"
  },
  {
    "id": 9,
    "title": "Task 9",
    "description": "Complete task 9 work",
    "created_time": "2026-05-01T16:00:00Z",
    "status": "completed"
  },
  {
    "id": 10,
    "title": "Task 10",
    "description": "Complete task 10 work",
    "created_time": "2026-05-01T17:00:00Z",
    "status": "active"
  },
  {
    "id": 11,
    "title": "Task 11",
    "description": "Complete task 11 work",
    "created_time": "2026-05-01T18:00:00Z",
    "status": "pending"
  },
  {
    "id": 12,
    "title": "Task 12",
    "description": "Complete task 12 work",
    "created_time": "2026-05-01T19:00:00Z",
    "status": "completed"
  },
  {
    "id": 13,
    "title": "Task 13",
    "description": "Complete task 13 work",
    "created_time": "2026-05-01T20:00:00Z",
    "status": "active"
  },
  {
    "id": 14,
    "title": "Task 14",
    "description": "Complete task 14 work",
    "created_time": "2026-05-01T21:00:00Z",
    "status": "pending"
  },
  {
    "id": 15,
    "title": "Task 15",
    "description": "Complete task 15 work",
    "created_time": "2026-05-01T22:00:00Z",
    "status": "completed"
  }
]

app.get('/', (req, res) => {
  res.send('Hello Worl!')
})


app.get("/api/movies", (req,res)=>{
  res.json(movie)
})

app.get("/api/movie/:title", (req,res)=>{
  const movies=movie.find(u=>u.title===req.params.title);
  if(!movie) return res.status(404).json({message:"not found"});
  res.json(movies)
})


app.get("/api/movies/:status", (req,res)=>{
  const movies=movie.find(o=>o.status===req.params.status);
  res.json(movies)
})


app.post("/api/task",(req,res)=>{
  const newTask={id:todo.length+1,...req.body}
  todo.push(newTask)
  res.json(newTask,{message:"task created"})
})


app.put("/api/task/:id",(req,res)=>{
  const value= task.find(s=>s.id=== parseInt(req.params.id))
  if(task.status==="active")
    return Object.assign(update,req.body)
  if(task.status==="pending")
    return res.json({message:"firstly completed task then update"})

  res.json(value)
})


app.delete("/api/tasks/:id",(req,res)=>{
  const user=task.find(i=>i.id=== parseInt(req.params.id))
  for (let i = 0; i < task.length; i++) {
   if(task[i].id===id){
    task.splice(i,1)
    res.json(user)
    break;
   }
  }
})



app.listen(port, () => {
  console.log(` app listening on port ${port}`)
})
