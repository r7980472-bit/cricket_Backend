
import express from 'express'
import {createMatch, GetMatch, getUserMatches, updateMatch, deleteMatch}from '../Controller/teamModelcontroller.js'

const teamModelrouter = express.Router()

teamModelrouter.get('/',(req,res)=>{
    res.send("hello world")
})

teamModelrouter.post('/create',createMatch)
teamModelrouter.get('/getAll',GetMatch)
teamModelrouter.get('/user/:userId',getUserMatches)
teamModelrouter.put('/update/:matchId',updateMatch)
teamModelrouter.delete('/delete/:matchId',deleteMatch)

export default teamModelrouter
