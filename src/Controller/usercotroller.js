import User from "../Model/userModel.js";

export async function Register(req,res) {
    console.log(req.body.name);
    const {Name,email,password} = req.body

    try {

        const check = await User.findOne({email})
        console.log(check);
        if(check){
            return res.status(400).send("Alredy Exists")
        }
        const option = new User({
            Name:Name,
            email,
            password,
            role: email === "admin@gmail.com" ? "admin":'user'
        })
        await option.save()
        return res.status(201).send(option)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }
    
}

export async function AllUser(req,res) {
   

    try {

       const data = await User.find()
       if (data.length == 0) {
         return res.status(404).send("NOT FOUND")
       }
        return res.status(201).send(data)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }
    
}


export async function Login(req,res) {
   const {email} = req.body
console.log(email);

    try {

       const data = await User.findOne({email})
       if (!data) {
         return res.status(404).send("NOT FOUND")
       }
        return res.status(201).send(data )
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }
    
}

export async function singleUser(req,res) {
   const {id} = req.params

    try {

       const data = await User.findById(id)
    //    const data = await User.findOne({_id:id})
    console.log(data);
    
       if (!data) {
         return res.status(404).send("NOT FOUND")
       }
        return res.status(200).json(data)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }
    
}

export async function updateUser(req,res) {
   const {id} = req.params
   const {Name, email, phone, avatar, bio} = req.body

    try {

       const data = await User.findByIdAndUpdate(
           id,
           {Name, email, phone, avatar, bio},
           {new: true}
       )
       
       if (!data) {
         return res.status(404).send("NOT FOUND")
       }
        return res.status(200).json(data)
        
    } catch (error) {
        console.log(error);
        return res.status(500).send("SERVER ERROR")
        
    }
    
}