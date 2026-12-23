import { URL } from "../models/url.js";

import shortid from "shortid";

export async function handleGenerateNewShortURL(req, res)
{
    const body = req.body;
    if(!body.url) return res.status(400).json({error : "URL required..."});
    const shortID = shortid();
    
    const formattedUrl = /^https?:\/\//i.test(url.trim())
      ? url.trim()
      : `https://${url.trim()}`;
      
    const existingEntry = await URL.findOne({ redirectURL: formattedUrl });
   if (existingEntry) {
   return res.redirect(`/home?id=${existingEntry.shortId}`);
    }
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.redirect(`/home?id=${shortID}`);
}

export async function handleGetURLandUpdate(req, res)
{
    const shortId = req.params.shortId; 
    const entry = await URL.findOneAndUpdate({
        shortId,
    },{
        $push:
        {
            visitHistory: {
                timestamp: Date.now()
            },
        },
    });  
if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }
    res.redirect(entry.redirectURL);
}

export async function handleAnalyticsandClicks(req, res)
{
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});

    return res.json({ totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    });
}