import express from "express";
import shortUrlRouter from "./routes/shortUrl.route.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/v1/url",shortUrlRouter);

app.get("/api/v1/health",(req,res)=>{
    
    res.json({
        status:"ok",
        server:"working",
    })
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})