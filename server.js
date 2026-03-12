const app = require('./src/app');
const connectDB = async () => {
    const conn = require('./src/config/db');
    await conn();
};

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
}).catch(err => {
    console.error('Failed to connect to DB', err);
});
