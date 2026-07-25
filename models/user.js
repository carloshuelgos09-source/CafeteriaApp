import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    nombre: {type: String, required: true, uppercase: true, trim: true},
    apellido: {type: String, required: true, uppercase: true, trim: true},
    telefono: {type: String, required: true, trim: true},
    correo_electronico:{type: String, required:true, unique: true,lowercase: true,trim:true},
    password:{type: String,required:true},
    codigoRecuperacion:String,
    codigoexpiracion:Date,
    rol:{type: String ,enum:["admin"], default: "usuario"}
},{timestamps: true});


userSchema.pre("save",async function() {

    if(!this.isModified("passwords"))  return;

     const salt = await bcrypt.genSalt(10);
    this.passwords = await bcrypt.hash(this.passwords, salt);
    
});

// finalmente crear  el modelo
const user =mongoose.model("User", userSchema);
export default user;