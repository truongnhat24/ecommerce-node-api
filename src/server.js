const app = require('./app');
const {sequelize} = require('./models');

const PORT = process.env.PORT || 3000;

sequelize.sync({alter: false}).then(() => {
    console.log('Database was synced');

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch(err => {
    console.error("Can't sync database: ", err);
})