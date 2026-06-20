import { nanoid } from "nanoid"
import {urlModel} from "../models/urlModel.js"
export async function generateShortUrl(req,res)
{
    const shortId=nanoid(8)
    let reqLink=req.body
    if(!reqLink.url)
        return res.json({failure : "No valid url received"})
    await urlModel.create(
        {
            shortId : shortId,
            redirectUrl : reqLink.url,
            visitHistory:[]
        }
    )
    return res.json({success : `Short url created id : ${shortId}`})
}
export async function getOriginalUrl(req,res)
{
    let shortId=req.params.shortId
    let originalUrlObject= await urlModel.findOne({shortId : shortId})
    if(!originalUrlObject)
        return res.json({error : `No url found to redirect with ${shortId}`})
    else
    {
        const visitTime={
            timestamps : Date.now()
        }
        originalUrlObject.visitHistory.push(visitTime)
        await originalUrlObject.save()
       // res.redirect(originalUrlObject.redirectUrl)
        return res.json({success : `Redirected to : ${originalUrlObject.redirectUrl}`})
    }
}