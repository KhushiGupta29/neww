const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");
const upload = require("../middleware/upload");

router.get("/", admin.dashboard);
//LISTING ROUTES
router.get("/new", admin.newForm);
router.get("/listing/:id/edit", admin.editForm);
router.put("/listing/:id", admin.update);
// router.post("/listing", admin.create);
router.post("/listing", upload.array("images",5), admin.create);
router.get("/listing/:id", admin.show);
router.delete("/listing/:id", admin.delete);

//DONATION ROUTES
router.get("/donations", admin.list);
router.post("/donations", admin.createDrive);
router.get("/donations/show/:id", admin.showDrive);
router.get("/donations/:id/edit", admin.editDrive);
router.put("/donations/:id", admin.updateDrive);
router.delete("/donations/:id", admin.deleteDrive);

//USER ACCESS ROUTES
router.get("/add-user", admin.addUser);
router.get("/", admin.listUsers);
router.post("/user-added", admin.createUser);
 router.get("/user-details/:id", admin.showUser);
router.delete("/user-details/:id", admin.deleteUser);










router.get("/login",admin.login);

// router.post("/login",admin.login);

router.get("/forgot-password",admin.forgot);

router.get("/signup",admin.signup);

// router.get("/reset-password/:token",(req,res)=>{
//     res.render("admin/reset-password");
// });


module.exports = router;


