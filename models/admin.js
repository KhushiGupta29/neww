const adminSchema = new Schema({

    name:{ type:String, required:true },
    email:{ type:String, required:true, unique:true },
    password:{ type:String},
  
    phone:{ type:String, required:true, unique:true ,match:/^[0-9]{10}$/},
  
  
},{timestamps:true});

module.exports = mongoose.model("Admin", adminSchema);