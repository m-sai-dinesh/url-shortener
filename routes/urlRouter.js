import exp from "express"
export const urlRouter=exp.Router()
import { generateShortUrl,
         getOriginalUrl
 } from "../controllers/urlController.js"
urlRouter.post("/",generateShortUrl)
urlRouter.get("/:shortId",getOriginalUrl)
