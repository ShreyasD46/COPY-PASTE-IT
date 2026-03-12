import mongoose from 'mongoose';
import {nanoid} from 'nanoid';

const textSchema = new mongoose.Schema({
  content:{
    type:String,
    required:true,
    maxLength: 2*(1024 * 1024)
  },
  uniqueId : {
    type:String,
    required:true,
    unique:true,
    default:() => nanoid(8) // generated an 8 charater unique ID
  },
  createdAt:{
    type:Data,
    default:Data.now,
    expires:3600 //ttl inedx: document will be in 3600 second
  }
});

const Text = mongoose.model('Text',textSchema);

export default Text;