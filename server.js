import express from "express";
import Redis from "ioredis";
import { getProductsFromDatabase } from "./productData.js";

const server = express();
const redis = new Redis();

server.get("/products",async(req,res)=>{
    let products = await redis.get('products')

    if(products){
        console.log("Cache hit");

        return res.json(JSON.parse(products))
    }
        console.log("Cache miss");
        products = await getProductsFromDatabase();
        await redis.set('products',JSON.stringify(products));
        res.json(products)
})


server.listen(3000,()=>{
    console.log("Server is running on port 3000");
})