import { Router } from "express";
import { find, findByID, signUp, update } from "./user.service.js";

const router   = Router()

router.post("/signup" , signUp)

router.put("/update/:id" , update  )

router.get("/by-email" , find )

router.get("/:id" , findByID   )






export default router