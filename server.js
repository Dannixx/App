require('dotenv').config();

const app = require('./src/app');

const mongoose = require('mongoose');

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log('MongoDB conectado');

    app.listen(PORT, () => {

        console.log(`Servidor corriendo en puerto ${PORT}`);

    });

})

.catch((error) => {

    console.log(error);

});