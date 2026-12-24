const jwt = require('jsonwebtoken');
const config = require('../infrastructure/services/config.service');

const adminPermissionMiddleware = (req, res, next) => {
    if(req?.user?.user_type ==='admin'){
        next()
    } else{
        throw new Error("You donot have permission.");
    }
    
};

module.exports = adminPermissionMiddleware;
