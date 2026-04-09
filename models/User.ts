import mongoose, {Schema,model,models} from 'mongoose';
import bcrypt from 'bcryptjs';
import { time } from 'console';
export interface IUser{
    email:string;
    password:string;
    _id?:mongoose.Types.ObjectId;
    createdAt:Date;
    updatedAt:Date;
}
// <IUser> is a generic type that specifies the shape of the document in the collection
const userSchema = new Schema<IUser>(
    {
    //if we add type different than string it will give us an error because we have defined the type of email as string in the interface
     email:{type:String,required:true,unique:true},
     password:{type:String,required:true},
},
{
    // this will automatically add createdAt and updatedAt fields to the document and will update them accordingly
    timestamps:true
}

);
userSchema.pre('save',async function(){
    // this will check if the password field is modified or not, if it is modified then it will hash the password and save it to the database
    if(this.isModified('password')){
      this.password = await bcrypt.hash(this.password,10);
    }
    //if password is not modified then it will just call the next function to save the document to the database
})
// this will check if the User model is already defined or not, if it is defined then it will use the existing model, otherwise it will create a new model
const User=models?.User || model<IUser>('User',userSchema);
export default User;