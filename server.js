import express from "express";
import Redis from "ioredis";

const server = express();
const redis = new Redis('redis://localhost:6379');
server.use(express.json())

server.post('/send/otp', async(req, res) => {
    console.log(req.body)
    const { phone } = req.body;
    const otp = Math.floor(1000 + Math.random() * 9000);
    await redis.set(`otp:${phone}`, otp, 'EX', 300);
    res.json({ message: "OTP sent successfully" });
})

server.get('/verify/otp', async (req, res) => {
    const { phone, otp } = req.query;
    console.log(otp)
    const storedOtp = await redis.get(`otp:${phone}`);
    console.log(storedOtp)
    if (storedOtp === otp) {
        res.json({ message: "OTP verified successfully" });
    } else {
        res.json({ message: "Invalid OTP" });
    }
})
server.listen(3000,()=>{
    console.log("Server is running on port 3000");
})