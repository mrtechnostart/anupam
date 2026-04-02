function authenticateTokenMiddleware(req, res, next){
    const authorizationHeader = req.headers.authorization // Bear
    if(!authorizationHeader){
        return res.status(401).json({
            "message":"Authorization header is missing"
        })
    }
    const token = authorizationHeader.split(" ")[1]
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        if(!decodedToken){
            return res.status(401).json({
                "message":"Invalid token"
            })
        }
        req.user.token = decodedToken
    } catch (error) {
        console.log(error)
        return res.status(401).json({
            "message":"Invalid token"
        })
    }
    next()
}

function middlewareForTesting(req, res, next){
    console.log("This is a middleware for testing")
    next()
}


module.exports = {
    authenticateTokenMiddleware,
    middlewareForTesting
}