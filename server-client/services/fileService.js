import cloudinary from "../config/cloudinaryConfig.js";

export const uploadFileToCloud = (fileObject) => {
  return new Promise((resolve,reject) => {
    if(!fileObject){
      return reject(new Error('No file provided. '));
    }
    //Use upload_stream to handle the buffer
    const uploadStream = cloudinary.uploader.upload_stream()
  })
}