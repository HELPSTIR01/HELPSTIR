const { MongoClient } = require('mongodb');

async function run() {
  const uri = process.env.MONGODB_URI || 'mongodb://root:example@localhost:27017/';
  const dbName = process.env.MONGODB_DB || 'helpstir';
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db(dbName);
    const testColl = db.collection('connection_test');
    const insertRes = await testColl.insertOne({ test: 'ok', ts: new Date() });
    console.log('Inserted id:', insertRes.insertedId);
    const doc = await testColl.findOne({ _id: insertRes.insertedId });
    console.log('Read back doc:', doc);
    await testColl.deleteOne({ _id: insertRes.insertedId });
    console.log('Deleted test document');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

run();
