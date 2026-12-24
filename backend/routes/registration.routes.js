import express from "express";
import {
    addRegistration,
    getRegistrations
} from "../controllers/registration.controller.js";

const router = express.Router();

router.post("/", addRegistration);
router.get("/", getRegistrations);

export default router;