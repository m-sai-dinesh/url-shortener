import exp from "express"
import { urlRouter } from "./routes/urlRouter.js"
import { connect } from "mongoose"
const port =3000
const app=exp()
app.use(exp.json())
app.use("/url-shortener",urlRouter)
connect("mongodb://localhost:27017/short-url")
.then(()=>{
    app.listen(port,()=>console.log(`Listening to port : ${port}`))
})
.catch(err=>console.log(err))
app.use((req, res, next) => {
    res.json({ message: `Invalid path ${req.url}` })
})
//error handling 
app.use((err,req, res, next) => {
    res.json({message:`Error : ${err.message}`})
})

