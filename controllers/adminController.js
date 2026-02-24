

const Listing = require("../models/listing.js");
const DonationDrive = require("../models/donationDrive.js");
const User = require("../models/user.js");


/* ================= DASHBOARD ================= */

exports.dashboard = async (req,res)=>{
  const allListings = await Listing.find({});
  const rentedListings = await Listing.find({status:"Rented"});
  const drives = await DonationDrive.find({status:"upcoming"}).sort({driveDate:1});
  const users = await User.find({});

  res.render("admin/dashboard",{
    adminName:"Admin",
    allListings,
    rentedListings,
    drives,
    users,
    activeTab:req.query.tab || "pending",

    stats:{
      activeRentals:15,
      pendingKYC:2,
      totalRevenue:15000,
      pendingRefunds:10
    },

    recentRentals:[
      { id:101,userName:"Rahul",itemName:"Blue Saree",status:"Active",date:"2026-01-28" },
      { id:102,userName:"Aditi",itemName:"Red Gown",status:"Completed",date:"2026-01-27" },
    ],

    kycUsers:[
      { id:"U-450",name:"Rahul Kumar",adhaar:"XXXX-XXXX-1234",kycStatus:"Pending" },
      { id:"U-451",name:"Neha Sharma",adhaar:"XXXX-XXXX-5678",kycStatus:"Pending" },
    ],

    refunds:[
      { rentalId:"R-998",userName:"Sarah Smith",deposit:5000,fine:0 },
      { rentalId:"R-999",userName:"Aman Verma",deposit:2000,fine:20 },
    ],
  });
};

//AUTHENTICATION
exports.login = (req,res)=>{
  res.render("auth/adminLogin");
};

exports.forgot = (req,res)=>{
  res.render("auth/adminForgot");
};

exports.signup = (req,res)=>{
  res.render("auth/adminSignup");
};





/* ================= LISTING ================= */

exports.newForm = (req,res)=>{
  res.render("admin/partials/modal-additem");
};

exports.create = async (req, res) => {
  try {
    let data = req.body.listing;

    console.log("=== DEBUG ===");
    console.log("req.files:", req.files);         // How many files arrived?
    console.log("req.file:", req.file);           // Is it going to single?
    console.log("data before:", data);

    if (req.files && req.files.length > 0) {
      data.images = req.files.map(file => "/uploads/" + file.filename);
    }

    console.log("images array:", data.images);    // What's being saved?
    console.log("=============");

    if (!data.owner || data.owner === "0") {
      data.owner = null;
    }
// In your POST/PUT route:

data.category      = [].concat(req.body.category      || []);
data.occasion_type = [].concat(req.body.occasion_type || []);


    const listing = await Listing.create(data);
    console.log("Saved listing images:", listing.images); // What actually saved?

    res.redirect("/preloved/admin#inventory-section");
  } catch (err) {
    console.error("ERROR:", err.message);
    res.status(500).send(err.message);
  }
};

exports.show = async (req,res)=>{
  const listing = await Listing.findById(req.params.id).populate("owner");
  res.render("admin/partials/outfit",{listing});
};


exports.editForm = async (req,res)=>{
  const listing = await Listing.findById(req.params.id);
  res.render("admin/partials/edit_outfit",{listing});
};


exports.update = async (req,res)=>{
  let data = req.body.listing;

  if(data.images){
    data.images = data.images.split(",").map(i=>i.trim());
  }

  await Listing.findByIdAndUpdate(req.params.id,data);
  res.redirect(`/preloved/admin/listing/${req.params.id}`);
};


exports.delete = async (req,res)=>{
  await Listing.findByIdAndDelete(req.params.id);
  res.redirect("/preloved/admin#inventory-section");
};



/* ================= DONATION ================= */

exports.list = async (req,res)=>{
  const drives = await DonationDrive.find({status:"upcoming"}).sort({driveDate:1});
  res.render("admin/partials/section-donations",{drives});
};

exports.createDrive = async (req,res)=>{
  await DonationDrive.create(req.body.drive);
  res.redirect("/preloved/admin#donations-section");
};

exports.showDrive = async (req,res)=>{
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/donation-show",{drive});
};

exports.editDrive = async (req,res)=>{
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/edit_donation",{drive});
};

exports.updateDrive = async (req,res)=>{
  await DonationDrive.findByIdAndUpdate(req.params.id,req.body.drive);
  res.redirect("/preloved/admin#donations-section");
};

exports.deleteDrive = async (req,res)=>{
  await DonationDrive.findByIdAndDelete(req.params.id);
  res.redirect("/preloved/admin#donations-section");
};



/* ================= USERS ================= */

exports.addUser = (req,res)=>{
  res.render("admin/partials/modal-addUser");
};


exports.createUser = async (req,res)=>{
  const newUser = await User.create(req.body.user);
  res.redirect("/preloved/admin#users-section");
};


/* ⭐ FIXED USER DETAILS PAGE */
exports.showUser = async (req,res)=>{

  const user = await User.findById(req.params.id);

  /* Fetch listings owned by user directly */
  const listings = await Listing.find({ owner:user._id });

  res.render("admin/partials/user-details",{
    user,
    listings
  });
};


exports.listUsers = async (req,res)=>{
  res.redirect("/preloved/admin#users-section");
};


exports.deleteUser = async (req,res)=>{
  await User.findByIdAndDelete(req.params.id);
  res.redirect("/preloved/admin#users-section");
};
















