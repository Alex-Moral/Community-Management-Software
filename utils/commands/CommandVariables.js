const TwoWeeks = 14 * 24 * 60 * 60 * 1000; //two weeks ago in miliseconds
//days hours mins seconds miliseconds

const Vars = {
    Today: new Date().toISOString().slice(0, 10),
    Threshold: new Date(Date.now() - TwoWeeks).toISOString().slice(0, 10),
};

module.exports = Vars;