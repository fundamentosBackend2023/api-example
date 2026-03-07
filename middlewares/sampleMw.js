const globalMw = (req, res, next) => {
    console.log('Hello from global mw');
    next();
}

const hierarMw = (req, res, next) => {
    console.log('This is a hierarchy mw');
    next();
}

const specificMw = (req, res, next) => {
    console.log('Specific execution');
    next();
}

module.exports = { globalMw, hierarMw, specificMw }