 import mongoose,{Mongoose} from "mongoose";

 interface MongooseCache {
    connent:Mongoose | null
    promise:Promise<Mongoose> | null;
 }

 declare global{
    var mongoose:MongooseCache 
 }

 let cached:MongooseCache= global.mongoose
 global.mongoose = cached;

 if (!cached){
    cached = global.mongoose = {connent:null, promise: null}
 }

async function connectDB(){
    if (cached.connent){
        return cached.connent
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands:false
        }
        cached.promise = mongoose.connect(`${process.env.MONGODB_URI}/quickcart` , opts).then(mongoose=>{
            return mongoose
        })
        
    }

    cached.connent = await cached.promise 
    return cached.connent
}

export default connectDB