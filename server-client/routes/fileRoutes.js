import express from "express";

import {uploadFile} from '../controllers/fileController.js';

import upload from '../middleware/multerConfig.js';

const router = express.Router();
// Apply the 'upload' middleware to this route.
// 'file' is the field name in the form-data from the client.
router.post("/upload",upload.single('file'),uploadFile);

// We will add the download route later as it depends on the DB record
// router.get('/download/:id', downloadFile);

export default router;