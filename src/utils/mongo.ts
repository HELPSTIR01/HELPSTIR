import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://root:example@localhost:27017/";
const dbName = process.env.MONGODB_DB || "helpstir";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!global._mongoClientPromise) {
  client = new MongoClient(uri);
  clientPromise = client.connect();
  global._mongoClientPromise = clientPromise;
} else {
  clientPromise = global._mongoClientPromise as Promise<MongoClient>;
}

export async function getDb() {
  const client = await clientPromise;
  return client.db(dbName);
}

export default getDb;
