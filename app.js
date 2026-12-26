require('dotenv').config()
const e=require('express'),m=require('mysql2/promise'),a=e(),p=m.createPool('mysql://'+process.env.DB_USER+':'+process.env.DB_PASSWORD+'@'+process.env.DB_HOST+'/'+process.env.DB_NAME)
a.get('/api/health',(q,s)=>p.query('SELECT 1').then(()=>s.send('Connected')).catch(()=>s.send('FAIL')))
a.use(e.static(__dirname));a.listen(5000,()=>console.log('on 5000'))
