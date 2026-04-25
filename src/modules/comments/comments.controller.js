import { Router } from "express";
import { createBulk, findOrCreate, getCommentDetails, newest, search, updateByID } from "./comments.service.js";

const router   = Router()


router.post('/create-bulk' ,createBulk )
router.patch("/:commentsId", updateByID)

router.post("/find-or-create" ,findOrCreate )
router.get("/search" ,search )
router.get("/newest/:postId" , newest)
//Get Specific Comment By PK with User and Post Information.
router.get("/details/:id" , getCommentDetails)

export default router