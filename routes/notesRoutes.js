import express from 'express'
import Note from '../model/noteModel.js'
const router = express.Router()


// obtener todas las notas
router.get('/', async (req, res) => {
    try {
        const notes = await Note.find()
        res.status(200).json(notes)
        console.log('OBTENIENDO TODAS LAS NOTAS')
    } catch (error) {
        console.error(error)
    }
})

// obtener una nota por id
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const note = await Note.findById(id)
        console.log(note)
        if(!note) return res.status(404).json({ error: ' Note no encontrada'})
        res.status(200).json(note)
        // console.log(typeof id)
        console.log('OBTENER NOTA POR ID')
    } catch (error) {
        console.error(error)
    }
})

// CREAR UNA NOTA
router.post('/', async (req, res) => {
    try {
        const { title, content } = req.body
        const newNote = new Note({ title, content })
        const savedNote = await newNote.save()
        res.status(201).json({ mensaje: 'Nota creada exitosamente', nota: savedNote})
        // console.log(newNote)
        // console.log(title)
        // console.log(content)  
        console.log('CREANDO UNA NOTA')      
    } catch (error) {
        console.error(error)
    }
})

// ELIMINAR UNA NOTA
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const deleteNote = await Note.findByIdAndDelete(id)
        if(!deleteNote) return res.status(404).json({ error: 'Nota no pudo ser eliminada'})
        res.status(200).json(deleteNote)
        console.log('ELIMINANDO UNA NOTA')
    } catch (error) {
        console.error(error)
    }
    
})

router.put('/:id', async (req, res) =>{
    try {
        const id = req.params.id
        const updateNote = await Note.findByIdAndUpdate(id, req.body, { new: true })
        if(!updateNote) return res.status(404).json({ error: 'Note no encontrado'})
        res.json(updateNote)
    } catch (error) {
        console.log(error)
    }
})

export default router