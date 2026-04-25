import { Router } from "express";
import { create, delet, getAllPosts, getAllPostsWithCounts } from "./posts.service.js";

const router   = Router()

router.post("/posts" ,create)
router.delete("/:postId" ,delet )
router.get("/details" , getAllPosts)
router.get("/comment-count" ,getAllPostsWithCounts )



export default router