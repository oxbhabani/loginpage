const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../model/user");


exports.register = async(req,res)=>{
    try{

        const {name,email,password} = req.body;

        const userExist = await User.findOne({email});

        if(userExist){
            return res.json({
                message:"User already exist"
            });
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user = new User({
            name,
            email,
            password:hashPassword
        });

        await user.save();

        res.json({
            message:"Registration successful"
        });

    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};



exports.login = async(req,res)=>{
    try{

        const {email,password} = req.body;

        const existLogin = await User.findOne({email});

        if(!existLogin){
            return res.json({
                message:"Email not exist"
            });
        }


        const match = await bcrypt.compare(
            password,
            existLogin.password
        );


        if(!match){
            return res.json({
                message:"Wrong password"
            });
        }


        const token = jwt.sign(
            {
                id: existLogin._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );


        res.json({
            message:"Login success",
            token
        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};