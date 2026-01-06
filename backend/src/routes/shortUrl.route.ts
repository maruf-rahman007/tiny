import { Router } from "express";

const shortUrlRouter = Router();


shortUrlRouter.post("/convert",(req,res)=>{
    console.log("POST /convert hit");
    const originalUrl = req.body.originalUrl;
    console.log("Original URL is:", originalUrl);

    const id = 123456; // from database
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    function encodeBase62(num:number) {
        let str = "";
        while (num > 0) {
        str = chars[num % 62] + str;
        num = Math.floor(num / 62);
        }
        return str;
    }

    const shortCode = encodeBase62(id);
    console.log("Created shortcode is "+shortCode);
    
    res.json({
        shortUrl: `tiny.io/${shortCode}`,
        status:"success"
    })
});

export default shortUrlRouter;

function generateRandomCode(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}