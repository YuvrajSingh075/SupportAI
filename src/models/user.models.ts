import mongoose from "mongoose";

interface Iuser{
    _id?: mongoose.Types.ObjectId,   // ? - Optional id & name
   name?: string,
   email: string,
   password?: string,
   createdAt?:Date,
   updatedAt?:Date,
}

const userSchema = new mongoose.Schema<Iuser>({
    name: {
        type:String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required : false
    },

}, {timestamps:true})

const User = mongoose.models?.User || mongoose.model("User", userSchema)

export default User

//singhyuvraj0374_db_user
//ZUWszznWwMMRIlbU
//mongodb+srv://singhyuvraj0374_db_user:ZUWszznWwMMRIlbU@cluster0.t204rdk.mongodb.net/