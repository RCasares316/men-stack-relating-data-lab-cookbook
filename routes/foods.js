const express = require("express");
const router = express.Router();

const User = require("../models/user.js");

// router logic will go here - will be built later on in the lab
router.get("/", async (req, res) => {
  const user = await User.findById(req.session.user._id);
  res.render("foods/index.ejs", { pantry: user.pantry });
});

router.get("/new", (req, res) => {
  res.render("foods/new.ejs");
});

router.post("/new", async (req, res) => {
  const currentUser = await User.findById(req.session.user._id);
  currentUser.pantry.push(req.body);
  // Save changes to the user
  await currentUser.save();
  //redirect to applications page
  res.redirect("/foods");
});

router.get("/:foodsId", async (req, res) => {
  const user = await User.findById(req.session.user._id);
  const foodsData = user.pantry.id(req.params.foodsId);
  res.render("foods/show.ejs", {
    foods: foodsData,
  });
});

router.get("/:foodsId/edit", async (req, res) => {
  const user = await User.findById(req.session.user._id);
  const foodData = user.pantry.id(req.params.foodsId);
  res.render("foods/edit.ejs", {
    foods: foodData,
  });
});

router.put("/:foodsId", async (req, res) => {
    const user = await User.findById(req.session.user._id)
    const foodData = user.pantry.id(req.params.foodsId)
    foodData.set(req.body)
    await user.save()
    res.redirect(`/foods/${req.params.foodsId}`)
});

router.delete("/:foodsId", async (req, res) => {
  const user = await User.findById(req.session.user._id);
  user.pantry.id(req.params.foodsId).deleteOne();
  await user.save();
  res.redirect("/foods");
});

module.exports = router;
