import express from "express";
import countryController from "../controllers/country.controller.js";
const router = express.Router();

router.post("/", countryController.addStatesByCountryName);
router.get("/getstates/:countryName", countryController.getStatesByCountryName);

export default router;
