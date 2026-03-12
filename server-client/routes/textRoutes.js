import express from "express";

import {createText,getTextById} from '../controllers/textControllers.js';
import e from "express";

const router = express.Router();

router.post("/",createText);
router.get("/:id",getTextById);

export default router;