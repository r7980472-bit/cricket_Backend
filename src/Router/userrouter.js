import express from 'express'
import { AllUser, Login, Register, singleUser, updateUser } from '../Controller/usercotroller.js'
const userRouter = express.Router()

userRouter.get('/',(req,res)=>{
    res.send("Hello From router")
})

userRouter.post('/reg',Register)
userRouter.post("/login",Login)
userRouter.post('/reg',Register)
userRouter.get('/users',AllUser) 
userRouter.get('/one/:id',singleUser)
userRouter.put('/update/:id',updateUser)

export default userRouter
