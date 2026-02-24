const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const DonationDrive = require("../models/donationDrive.js");

router.get("/", userController.home);
router.get("/about", userController.about);
router.get("/contact_us", userController.contact);
router.get("/collections", userController.collections);
router.get("/faq", userController.faq);
router.get("/how_it_works", userController.howItWorks);
router.get("/user/:id", userController.dashboard);
router.get("/cart", userController.cart);

router.get("/category/:subCategory", userController.categoryPage);
router.get("/listing/:id", userController.listing_details);


router.get("/login", userController.login);
router.get("/signup", userController.signup);
router.get("/forgot", userController.forgot);

router.get("/donation-drives", async (req, res) => {
    try {
      const drives = await DonationDrive.find()
        .sort({ driveDate: -1 });
  
      res.render("user/all-drives", { drives });
  
    } catch (err) {
      console.log(err);
      res.redirect("/preloved");
    }
  });
module.exports = router;

