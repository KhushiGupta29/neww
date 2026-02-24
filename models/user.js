const mongoose = require("mongoose");
const {Schema} = mongoose;

// const wishlistSchema = new Schema({
//   itemId:{ type:Schema.Types.ObjectId, ref:"Listing" },
//   title:String,
//   pricePerDay:Number,
//   image:String
// },{_id:false});

const userSchema = new Schema({

  name:{ type:String, required:true },
  email:{ type:String, required:true, unique:true },
  password:{ type:String},

  phone:{ type:String, required:true, unique:true ,match:/^[0-9]{10}$/},

  profilePic:String,

  address:{
    house_no:String,
    street:String,
    city:String,
    state:String,
    pincode:String
  },

  aadhaar_no:String,
  bank_account_no:String,
  ifsc_code:String,

  wallet_balance:{ type:Number, default:0 },

  kyc_status:{
    type:String,
    enum:["Pending","Completed"],
    default:"Pending"
  },

  // rentalsTaken:[
  //   { rental_id: {type:Schema.Types.ObjectId, ref:"Listing" }}
  // ],

  rentalsGiven:{
    type:[{ type:Schema.Types.ObjectId, ref:"Listing" }],
    default:[]
   },

 

  join_date:{ type:Date, default:Date.now },

  //wishlist:[wishlistSchema],

},{timestamps:true});

module.exports = mongoose.model("User", userSchema);