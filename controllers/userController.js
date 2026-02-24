const Listing = require("../models/listing.js");
const DonationDrive = require("../models/donationDrive.js");
const User = require("../models/user.js");



// exports.home = (req,res)=> res.render("user/home");
exports.about = (req,res)=> res.render("user/about");
exports.contact = (req,res)=> res.render("user/contact_us");
exports.collections = (req,res)=> res.render("user/collections");
exports.login = (req,res)=> res.render("auth/userLogin");
exports.faq = (req,res)=> res.render("user/faq");
exports.signup = (req,res)=> res.render("auth/userSignup");
exports.forgot = (req,res)=> res.render("auth/userForgot");
exports.howItWorks = (req,res)=> res.render("user/how_it_works");
exports.lahenga = (req,res)=> res.render("user/lahenga");
exports.lahenga1 = (req,res)=> res.render("user/lahenga1");




exports.home = async (req,res)=>{
  // try {
  //   const upcomingDrives = await DonationDrive.find({
  //     status: "upcoming",
  //     driveDate: { $gte: new Date() }
  //   }).sort({ driveDate: 1 });

  //   res.render("user/home", {
  //     donationDrives: upcomingDrives
  //   });

  // } catch (err) {
  //   console.log(err);
  //   res.render("user/home", { donationDrives: [] });
  // }
  try {
    const today = new Date();

    // Auto mark completed if date passed
    await DonationDrive.updateMany(
      { driveDate: { $lt: today }, status: "upcoming" },
      { status: "completed" }
    );

    // Fetch only 3 upcoming
    const upcomingDrives = await DonationDrive.find({
      status: "upcoming"
    })
    .sort({ driveDate: 1 })
    .limit(3);

    res.render("user/home", {
      donationDrives: upcomingDrives
    });

  } catch (err) {
    console.log(err);
    res.render("user/home", { donationDrives: [] });
  }
 };

 exports.categoryPage = async (req, res) => {
  try {
    const { subCategory } = req.params;

    const listings = await Listing.find({
      sub_category: subCategory,
 
    });

    res.render("user/categoryPage", {
      listings,
      subCategory
    });

  } catch (err) {
    console.log(err);
    res.send("Error loading category");
  }
};

exports.listing_details = async (req, res) => {
  try {
    const item = await Listing.findById(req.params.id);

    if (!item) {
      return res.redirect("/");
    }

    // Related products (same sub category, exclude current item)
    const related = await Listing.find({
      sub_category: item.sub_category,
      _id: { $ne: item._id },
      
    });

    res.render("user/listingDetails", {
      item,
      related
    });

  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

exports.dashboard = async (req,res)=>{

  const user = await User.findById(req.params.id);

  /* Fetch listings owned by user directly */
  const listings = await Listing.find({ owner:user._id });

  res.render("user/user_dashboard",{
    user,
    listings
  });
};
  


exports.cart = (req,res)=>{
  const cartItems=[{
    id:1,
    name:"Red Bridal Lehenga",
    size:"M",
    price:2500,
    image:"/pictures/lehenga.jpg"
  }];

  const totalAmount = cartItems.reduce((sum,item)=> sum+item.price,0);
  res.render("user/cart",{cartItems,totalAmount});
};
