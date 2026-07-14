import mongoose from "mongoose";

const connectDB = async function () {
    try{
        await mongoose.connect(process.env.MONGO_URI)
       console.log('mongoDB connected');

    }catch(err){
        console.log('something went wrong' ,err);
        
    }
       
       
    
}
export default connectDB