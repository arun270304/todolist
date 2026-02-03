import mongoose from "mongoose";
const todoschema=new mongoose.Schema({
    Task:{
        type:String,
        require:true
    },
    complete:{
        type:Boolean,
        default:false
    }
},
{timestamps:true});
const todomodel= mongoose.model('todomodel',todoschema);
export default todomodel;
