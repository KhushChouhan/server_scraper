const express = require('express')
const cors = require('cors')
const { MongoClient } = require('mongodb')

const app = express()

app.use(cors())

const MONGO_URI =
  'mongodb+srv://khushchouhan9680_db_user:9680796461@cluster0.2xwtrmi.mongodb.net/?appName=Cluster0'

const client = new MongoClient(MONGO_URI)

async function start() {
  await client.connect()

  const db = client.db('scraper')

  const col = db.collection('progress')

  app.get('/progress', async (req, res) => {
    const data = (await col.findOne({ name: 'scraper' })) || {}

    res.json({
      rows: data.rows || 0,
      total: data.total || 1000000,
    })
  })

  app.listen(5000, () => {
    console.log('API running on http://localhost:5000')
  })
}

start()
