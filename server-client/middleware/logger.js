

const  logger = (req,res,next) => {
  const timestamp  = new Date().toLocaleString();
  console.log(`${timestamp} | ${req.method} request receieved for URL:${req.originalUrl}`);
};

export default  logger;
