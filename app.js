import express from 'express';
const app=express();
const port=5000;
import connectDB from './Db/connectdb.js';
import route from './routes/route.js';
const DATABASE_URL=process.env.DATABASE_URL||"mongodb://localhost:27017";


// database connection 
connectDB(DATABASE_URL)

//api
app.use(express.json());

app.use('/',route);


app.listen(port,()=>{
    console.log('server is running at port : 5000');
})