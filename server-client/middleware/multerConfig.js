import multer from "multer";

const storage   =  multer.memoryStorage();

const fileFilter = (req,file,cb) =>{

  const allowedTypes = [
    'image/jpeg',
        'image/png',
        'image/gif',
        'application/pdf',
        'application/msword', // .doc
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
        'text/plain', // .txt
        'application/zip'
  ]
  if(allowedTypes.includes(file.mimetype)){
    cb(null,true); // accept files
  }
  else{
    cb(new Error("invalid file type"), false
    )
  }
};