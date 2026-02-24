const mongoose = require("mongoose");

const outfitSchema = new mongoose.Schema({

  itemId:{ type:String, unique:true,required: true},

  title:{ type:String },
  description:String,

  sub_category:{
    type:String,
    enum:["Lahenga", "Sarees", "Sharara", "Co-ord-sets", "Cocktail-Dresses", "Suits", "Kurta-set",
    "Sherwani", "Tuxedo", "2-Piece-Suits", "3-Piece-Suits", "Blazers", "Sadri","Other"],
    default:"Other"
  },

  category:[{
    type:String,
    enum:["Ethnic","Western","Traditional","Indowestern","Partywear","Casual","Fancydress","Other"],
    default:"Other"
  }],

  gender:{
    type:String,
    enum:["Male","Female","Gender Neutral"]
  },
  color: [{
    type: String,
    enum: ["Red","Pink","Blue","Navy","Green","Yellow","Orange","Purple","Maroon",
           "Gold","Silver","White","Black","Beige","Peach","Teal","Multicolor","Other"],
    default: "Other"
  }],
  rentPerDay:{ type:Number, required:true },

  images:[String],

  status:{
    type:String,
    enum:["Available","Rented","Maintenance","Removed"],
    default:"Available",
    index: true
  },

  security_amt:{ type:Number, default:0 },
  totalRentCount:{ type:Number, default:0 },

  size:{
    type:String,
    enum:["XS","S","M","L","XL","Free Size"]
  },

  occasion_type:[{
    type:String,
    enum:["Wedding","Birthday","Festival","Mehandi","Sangeet","Date","Diwali","Other"],
    default:"Other"
  }],
  material:{
    type:String,
    enum:["Silk","Cotton","Velvet","Chiffon","Gorgette","Other"]
  },

    /* OWNER LINK */
  owner_type:{
    type:String,
    enum:["Store","User"]
  },

  owner:{
    type:mongoose.Schema.Types.ObjectId, ref:"User", default: null},

  store_id:{
    type:String,
  },
},{
  timestamps:{
    createdAt:"created_date",
    updatedAt:"updated_date"
  }
});

module.exports = mongoose.model("Listing", outfitSchema );