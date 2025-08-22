import studentModel from "../models/crudSchema.js";

const getAllReacord = (req,res)=>{
     res.send("get all record")
};

const createNewReacord = async (req,res)=>{
   try{
    const{name,age,city,fees}= req.body;
     const data= await studentModel({
        name:name,
        age:age,
        city:city,
        fees:fees
    });
    if(data){
        await data.save();
        console.log("New record crated")
    }
    res.send(data)
   }
   catch(error){
    console.log(error.message)
   }
};

const readReacordById = (req,res)=>{
     res.send("read ReacordBy Id ")
};

const updateReacordById = (req,res)=>{
     res.send("update ReacordBy Id ")
};

const deleteReacordById = (req,res)=>{
     res.send("delete ReacordBy Id ")
};

export {getAllReacord,createNewReacord,readReacordById,updateReacordById,deleteReacordById};