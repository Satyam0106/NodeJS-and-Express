const shortid = require('shortid');
const  URL = require('..models/url')
async function handleGenerateNewShortURL(req, res){
    const shortId = nanoid(7);
    const body = req.body;
    if(!body.URL){
        return res.status(400).json({
            error :'URL is required'
        })
    }
    await URL.create({
        shortId : shortId,
        redirectURL : req.body,
        visitHistory :[],
    });
    return res.json({id:shortId});
}


module.exports = {
    handleGenerateNewShortURL ,
}