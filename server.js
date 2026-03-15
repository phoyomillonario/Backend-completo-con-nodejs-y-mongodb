import express from 'express'
import router from './routes/notesRoutes.js'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()
const app = express()
// Medleware
app.use(express.json())
app.use("/notes", router)

const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGO_DB_URI)
.then(() => {
    console.log('DATABASE MONGO DB CONECTADA')
    app.listen(PORT, () => {
        console.log(`Servidor levantado en http://localhost:${PORT}`)
    })
})
.catch(err => console.error(err))
