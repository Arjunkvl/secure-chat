import redis from "redis";
import delay from "../helpers/delay_helper.js";

const client = redis.createClient({
  url: process.env.REDIS_URI,
});
let isConnected = false;
while(!isConnected){
    try {
        await client.connect();
        console.log(`connected to redis server at ${process.env.REDIS_URI}`);
        isConnected = true;
    } catch (error) {
        console.log(`cannot connect to redis ${error}`);
        await delay(3000);
    }
}
 
export default client;
