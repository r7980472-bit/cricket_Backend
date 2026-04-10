import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');
import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import userRouter from './src/Router/userrouter.js'
import ConnectDB from './src/DB/databse.js'
import teamModelrouter from './src/Router/teamModelrouter.js'
import cors from 'cors'
const app = express()
app.use(cors({
  origin:"*"
}))
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World')
})

app.use('/user',userRouter)
app.use('/team',teamModelrouter)
// app.use('/all',userRouter)
// app.use('/product',userRouter)

ConnectDB()
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})