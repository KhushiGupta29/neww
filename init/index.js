const mongoose = require("mongoose");

// const initData = require("./data.js");
const Listing= require("../models/listing.js")

const driveData = require("./donation.js");
const drive= require("../models/donationDrive.js")
const user= require("../models/user.js")



const MONGO_URL="mongodb://127.0.0.1:27017/preloved";
// MongoDB connection

main()
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

  async function main(){
    await mongoose.connect(MONGO_URL);
  }


  const initDB = async ()=>
  {
    // await Listing.deleteMany({});
    // await Listing.insertMany(initData.data);
    await drive.deleteMany({});
    await drive.insertMany(driveData.donation);

    console.log("data was inserted");

  }

  initDB();