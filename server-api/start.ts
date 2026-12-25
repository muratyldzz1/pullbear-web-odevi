import { app } from './app'
const port = Number(process.env.PB_API_PORT || 3001)
app.listen(port, '127.0.0.1', () => console.log('Katalog http://127.0.0.1:' + port))
