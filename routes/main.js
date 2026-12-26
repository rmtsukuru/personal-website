import express from "express";

import courseRouter from "./courses.js";
import writingRouter from "./writing.js";
import { calculateAge } from "../util/date.js";
import { education, workExperience } from "../util/cv_data.js";

const router = express.Router();

router.use("/courses", courseRouter);
router.use("/writing", writingRouter);

router.get("/", (req, res) => {
  const data = {
    ...req.data,
    title: "Samantha Randolph",
    stylesheets: ["home"],
    message: "More coming soon...",
  };
  res.render("index", data);
});

router.get("/about", (req, res) => {
  const data = {
    ...req.data,
    title: "About - Samantha Randolph",
  };
  res.render("about", data);
});

router.get("/test-js", (req, res) => {
  const data = {
    ...req.data,
    title: "Test JavaScript",
  };
  res.render("test_js", data);
});

router.get("/resume", (req, res) => {
  const age = Math.trunc(calculateAge());
  const data = {
    ...req.data,
    title: "CV - Samantha Randolph",
    stylesheets: ["resume"],
    age,
    institutions: education,
    jobs: workExperience,
  };
  res.render("resume", data);
});

export default router;

