const ThirtyDays = 30 * 24 * 60 * 60 * 1000; //Thirty One Days ago in miliseconds

const Vars = {
    Today: new Date().toISOString().slice(0, 10),
    Threshold: new Date(Date.now() - ThirtyDays).toISOString().slice(0, 10),
};

module.exports = Vars;