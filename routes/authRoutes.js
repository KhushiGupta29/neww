 /* ── Admin Auth ── */
 router.get("/login",   redirectIfAdminLoggedIn, getAdminLogin);
 router.post("/login",  redirectIfAdminLoggedIn, postAdminLogin);
 router.get("/logout",  adminLogout);
 router.get("/forgot-password",        getAdminForgot);
 router.post("/forgot-password",       postAdminForgot);
 router.get("/reset-password/:token",  getAdminReset);
 router.post("/reset-password/:token", postAdminReset);

 //USER
 
 router.get("/login",    redirectIfUserLoggedIn, authController.getUserLogin);
router.get("/signup",   redirectIfUserLoggedIn, authController.getUserSignup);
router.get("/forgot",   authController.getUserForgot);

/* ── Auth POST ── */
router.post("/login",   redirectIfUserLoggedIn, authController.postUserLogin);
router.post("/signup",  redirectIfUserLoggedIn, authController.postUserSignup);
router.post("/forgot",  authController.postUserForgot);

/* ── Reset password ── */
router.get("/reset-password/:token",  authController.getUserReset);
router.post("/reset-password/:token", authController.postUserReset);

/* ── OTP login ── */
router.get("/otp-login",   redirectIfUserLoggedIn, (req, res) =>
  res.render("auth/otpRequest", { error: null })
);
router.post("/otp-login",  authController.sendUserOTP);
router.get("/verify-otp",  authController.getVerifyOTP);
router.post("/verify-otp", authController.postVerifyOTP);

/* ── Google OAuth ── */
router.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/user/login" }),
  authController.googleCallback
);

/* ── Logout ── */
router.get("/logout", authController.userLogout);
