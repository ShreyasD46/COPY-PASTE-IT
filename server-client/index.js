import express from "express"
import "dotenv/config"
import logger from "./middleware/logger.js"
import { Server } from "socket.io";
import connectDB from "./config/db.js";



const  app = express();
const server = http.createServer(app);
const io = new Server(server,{cors:{
  origin:"*",
}});


const PORT = process.env.PORT ||  3000;
// --- Middleware Registration ---
// app.js (add this line)
// Serve static files from the 'public' directory

app.use(logger);
app.use(express.static('public'));
// --- Socket.IO Connection Logic ---
io.on('connection',(socket) => {
  console.log(`user connected with socket id:${socket.id}`);
  socket.on('disconnect',() => {
    console.log(`User disconnetc with socelt id:${socket.id}`);
  })
})

connectDB();//calling the function to connect to the database

//routes -->
app.get("/",(req,res)=>{
  console.log("backend is up n rnning!");
  return res.json({
    message:"home page"
  })
});

  // --- Start the Server ---
// We listen on the 'server' instance, not the 'app' instance

server.listen(PORT,()=>{
  console.log(`Server is running on ${PORT}`)
});