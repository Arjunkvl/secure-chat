import { MongoClient, ServerApiVersion } from "mongodb";
import delay from "../helpers/delay_helper.js";


export const dbName = "test-db";
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let isConnected = false;
while (!isConnected){
  try {
    await client.connect();
    isConnected = true;
    console.log(`connected to mongodb at ${uri}`);  
  } catch (error) {
    console.log(`cannot start a connection ${error}`);
    await delay(3000);
  }
}

export default client;
