const express = require('express')
const cors = require('cors')

const playerRouter = require('./routes/players')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/players', playerRouter)

app.listen(4000, 'localhost', () => {
    console.log('Server is waving at you')
})