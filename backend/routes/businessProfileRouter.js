import express from "express";
import { clerkMiddleware } from "@clerk/express";
import multer from "multer";
import path from "path";
import { createBuinessProfile, getMyBusinessProfile, updateBusinessProfile } from "../controllers/businessProfileController.js";

const businessProfileRouter = express.Router();

businessProfileRouter.use(clerkMiddleware());

//multer setup
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(process.cwd(), "uploads"));
    },
    filename: function (req, file, cb) {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname);
        cb(null, `business-${unique}${ext}`);
    },
});

const upload = multer({ storage: storage });

//create 
businessProfileRouter.post("/",
    upload.fields([
        { name: "logoName", maxCount: 1 },
        { name: "stampName", maxCount: 1 },
        { name: "signatureNameMeta", maxCount: 1 }
    ]),createBuinessProfile );

//to update
businessProfileRouter.put(
    "/:id",
    upload.fields([
        { name: "logoName", maxCount: 1 },
        { name: "stampName", maxCount: 1 },
        { name: "signatureNameMeta", maxCount: 1 }
    ]),
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;