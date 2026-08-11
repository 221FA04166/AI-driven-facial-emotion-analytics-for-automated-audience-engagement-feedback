const express=require('express');
const app= express();
const path= require('path');

app.use(express.static(__dirname+'/webrtcAngular'));

app.listen(process.env.PORT||4200);


//PathLocationStradegy
app.get('/*', function(req,res) {
  res.sendFile(path.join(__dirname+'/webrtcAngular/index.html'));
});

console.log('Console Listening');
