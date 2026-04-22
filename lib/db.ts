import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || '';

if(!MONGODB_URI){
    throw new Error('Please define the MONGODB_URI environment variable');
}
// if the connection is already established then use the existing connection, otherwise create a new connection
let cached =global.mongoose;
// this will check if the cached object is null or not, if it is null then it will create a new object with 
// connection and promise properties, otherwise it will use the existing object
if(!cached){
    cached={connection:null,promise:null};
    global.mongoose=cached;
}

async function connectToDatabase()
    {
        // if the connection is already established then return the existing connection
        if(cached.connection){
            return cached.connection;
        }
        // if the connection is not established yet, then create a new connection and store it in the cached object
        if(!cached.promise){
            mongoose.connect(MONGODB_URI)
            .then(()=>{
                // this will create a promise that resolves to the connection object when the connection is established successfully
                mongoose.connection
            })
        }
        try{
            // this will wait for the promise to resolve and then store the connection object in the cached object
           cached.connection=await cached.promise;     
        }
        catch(error){
          cached.promise=null;
          throw error;
        }
        // this will return the connection object from the cached object
        return cached.connection;
    }

export default connectToDatabase;