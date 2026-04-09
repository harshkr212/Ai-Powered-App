import mongoose, {Schema,model,models} from 'mongoose';

const VIDEO_DIMENSIONS ={
    height:1920,
    width:1080
} as const;
//here as const is used to make the object readonly and to infer the literal types of the properties instead of the general types like number or string

export interface IVideo{
  title:string;
  description:string;
  videoUrl:string;
  thumbnailUrl:string;
  controls:boolean;
  transformation:{height:number;
    width:number;
    //?. is used to make the property optional, it means that the property may or may not be present in the object
    quality?:number
  };
  _id?:mongoose.Types.ObjectId;
  createdAt:Date;
  updatedAt:Date;
}

const videoSchema = new Schema<IVideo>(
    {
        title:{type:String,required:true},
        description:{type:String,required:true},
        videoUrl:{type:String,required:true},
        thumbnailUrl:{type:String,required:true},
        controls:{type:Boolean,default:true},
        transformation:{
            height:{type:Number,default:VIDEO_DIMENSIONS.height},
            width:{type:Number,default:VIDEO_DIMENSIONS.width},
            quality:{type:Number,min:1,max:100}
        }
        },
      {
        timestamps:true
      }
    
)
//here  models?.Video is used to check if the Video model is already defined or not, if it is defined then it will use the existing model, otherwise it will create a new model using the videoSchema and the name 'Video'
const Video=models?.Video || model<IVideo>('Video',videoSchema);

export default Video;