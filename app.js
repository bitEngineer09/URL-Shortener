import express from 'express';
import shortnerRoutes from './routes/shortner-routes.js';

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', 'views');


app.use('/', shortnerRoutes);

app.listen(process.env.PORT, () => console.log(`Server started at PORT: ${process.env.PORT}`));
