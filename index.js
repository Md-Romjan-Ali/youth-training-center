const express = require('express');
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors')
const PORT = process.env.PORT || 5000;
require('dotenv').config()

app.use(express.json())
app.use(cors())
const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    await client.connect();
    const db = client.db("youth");
    const registrationCollection = db.collection("regidata");

    app.post('/registration', async (req, res) => {
        const registrationData = req.body;
        const result = await registrationCollection.insertOne(registrationData)
        res.send(result)
    })
    app.get('/get/registrationdata/:id', async (req, res) => {
        const id = req.params.id
        const query = { _id: new ObjectId(id) };
        const result = await registrationCollection.findOne(query);
        res.send(result)
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    })
}
run().catch((error) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
});

app.get('/', (req, res) => {
    res.send('hellow world')
})