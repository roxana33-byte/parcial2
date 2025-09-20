
let habitaciones = []; 


exports.index = (req, res) => {
    res.render('index76', { habitaciones });
};


exports.createForm = (req, res) => {
    res.render('create76');
};


exports.create = (req, res) => {
    const { id, noHabitacion } = req.body;
    habitaciones.push({ id, noHabitacion });
    res.redirect('/');
};


exports.show = (req, res) => {
    const { id } = req.params;
    const habitacion = habitaciones.find(h => h.id === id);
    res.render('show76', { habitacion });
};
