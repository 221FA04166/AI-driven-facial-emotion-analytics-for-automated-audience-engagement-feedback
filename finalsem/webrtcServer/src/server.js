const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const session = require('express-session')
const RedisStore = require('connect-redis')(session)
const redis = require('redis')
const redisClient = redis.createClient()
const config = require('./config')
const cors = require('cors')
const { validate } = require('./middlewares/policies')
const { v4: uuidv4 } = require('uuid');
const { fetchLicense } = require('./licenseService')
const RoomSession = require('./models/session')
const Profile = require('./models/profile')
const http = require('http');
let server = http.createServer(app);
const licenseService = require('./licenseService')
const bodyParser = require('body-parser')
const axios = require('axios');
//enable cors
app.use(cors())
app.use(bodyParser({limit: '50mb'}))
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json())

//websockets process
const io = require('socket.io')(server);
const SignallingService = require('./signallingService')(io);
io.sockets.on('connection', SignallingService.listen);
io.sockets.on('error', e => console.log(e));
//loading db
require('./db/mongoose')

app.use(cookieParser());
app.use(session({
  secret: config.secret,
  resave: false,
  saveUninitialized: false,
  name: "secretname", 
  key: 'user_sid',
   cookie: {
    httpOnly: true,
    // secure: true,
    sameSite: true,
  },
  store: new RedisStore({ client: redisClient }),
}));



//API for webrtc call
app.post('/api/v2/webrtc/call/:orgid',async (req,res) => {

  try {
    
    if(req.headers.authorization){
      let validateApiToken = await licenseService.validateApiToken(req.params.orgid,req)
      let profileId = req.body.profileId
    
      if(validateApiToken){
        let validateLicense = await licenseService.fetchLicense(req.params.orgid,req)
      
        if(validateLicense.allow){
   
          let roomId = uuidv4();
  
          let roomSession = await RoomSession.create({
            session_id: req.session.id,
            room_id: roomId,
            orgid: req.params.orgid,
            profileId,
            created_on : new Date(Date.now())
          })
        
          req.session.webrtc = {
            room: roomSession
          }

          if(!roomSession) throw new Error("Room creation failed!")

          res.status(200).send({
            status: 200,
            id: req.session.id,
            type: 'peer-to-peer',
            video_call_url: `http://localhost:4200/meeting/${roomId}?session_id=${req.session.id}&&`,
            video_call_url_query_parameter: {
                                    name: "Default",
                                    audioStatus: true || false,
                                    videoStatus: true || false,
                                  },
            session: roomSession,
            message: "Meeting link generated!",
            created_on: roomSession.created_on
          })

        }else{
          throw new Error("License validation failed!")
        } 
      }else{
        throw new Error("Token validation failed!")
      }
    }else{
      throw new Error("Token is missed!")
    }  
  
  } catch (error) {
    res.status(400).send({
      status: 400,
      message: error.message
    })
  }
  
})
// validate room
app.get('/api/v2/webrtc/validateRoom/:session_id', async (req,res) => {
  var session;
  let sessionId = 'sess:'+req.params.session_id, roomId = req.headers.roomid;

    try {

      if(!roomId) throw new Error("Invalid parameters! roomid is missing!")
      
      redisClient.GET(sessionId, (err, data) => {
        if(err) throw new Error()
        
        session = JSON.parse(data);
    
        if(session && req.params.session_id === session.webrtc.room.session_id && roomId === session.webrtc.room.room_id){
          res.status(200).send({
                    status: true,
                    message: "Authorized access!"
                  })
        }else{
          res.status(400).send({
            status: false,
            message: "Unauthorized access!"
          })
        }
      
      })
    } catch (error) {
      res.status(400).send(error.message)
    }

 
})

//destroy room
app.get('/api/v2/webrtc/destroyRoom/:session_id', async (req,res) => {
  var session;
  let sessionId = 'sess:'+req.params.session_id, roomId = req.headers.roomid;


    try {
      
      await RoomSession.findOneAndUpdate({session_id :sessionId},{
        ended_time: new Date(Date.now())
      })

      redisClient.GET(sessionId, (err, data) => {
        if(err) throw new Error()
        session = JSON.parse(data);
    
        if(session && req.params.session_id === session.webrtc.room.session_id && roomId === session.webrtc.room.room_id){

          redisClient.DEL(sessionId, (err, data) => {
            if(err) throw new Error()
    
            res.status(200).send({ status: true,
                        data,
                        message: "Room session destroyed!"})          
          })
          
        }else{
          res.status(400).send({ 
            status: false,
            message: "Unauthorized access!"})  
        }
      })
    } catch (error) {
      res.status(400).send(error.message)
    }

})

//create profiles and session
app.post('/api/v2/webrtc/session/:session_id/:isHost', async (req,res) => {
  
  try {
    let sessionId = req.params.session_id;
    let is_host = req.params.isHost;
    let profile;

    
    let session = await RoomSession.findOne({session_id :sessionId})
   
    if(!session) throw new Error("Session doesn't exist!");
  
    if(is_host === "true"){
      

      profile = await Profile.create({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        session: session.session_id
      })
      if(!profile) throw new Error("Profile creation failed!")

      let updateSession = await RoomSession.findOneAndUpdate({session_id :sessionId},{
        host: profile._id
      })

      if(!updateSession) throw new Error("Session updation failed!")

    }else{
      profile = await Profile.create({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        session: session.session_id
      })
      console.log("++++++++++CREATEDUSER",profile)
      if(!profile) throw new Error("Profile creation failed!")

      let updateSession = await RoomSession.findOneAndUpdate({session_id :sessionId},{
        user: profile._id
      })
      
      if(!updateSession) throw new Error("Session updation failed!")

    }

    res.status(200).send({
      status: 200,
      message: "Profile created sucessfully!",
      profile
    })
    
  } catch (error) {    
    res.status(400).send({
      status: 400,
      message: error.message
    })
    
  }
})

// Profile feedback
app.post('/api/v2/webrtc/feedback/:profile_id',async (req,res) => {

  let profileId = req.params.profile_id;
  let feedback = req.body.feedback;
  try {
    let profile = await Profile.findByIdAndUpdate({profileId},{feedback});

    if(!profile) throw new Error("Invalid profile id")

    res.status(200).send({
      status: 200,
      message: "Feedback submition successfully!"
    })

  } catch (error) {
    res.status(400).send({
      status: 400,
      message: "Feedback submition failed!",
      error: error.message
    })
  }
})

// Profile emotion stats creation
app.post('/api/v2/webrtc/emotional-ai/:profile_id', async (req, res) => {
  console.log("***************************req.params.profile_id",req.params.profile_id)
  let profileId = req.params.profile_id;
  
  let emotional_ai_stats = {
    face_stats: req.body.emotional_ai_stats
  };

  let logMeta = {                      
    action_by: profileId 
  };

  try {
    let profile = await Profile.findById({ _id: profileId });
    
    if (!profile) throw new Error("Invalid profile id!");
    
    if (emotional_ai_stats['face_stats'].length > 10) {
      // ml API call with axios
      const response = await axios.post(
        'http://127.0.0.1:5000/ml/emotional-ai/api/v.1.0/face-stats',
        emotional_ai_stats['face_stats'],
        { headers: { 'Content-Type': 'application/json' } }
      );

      const stats_analysis = response.data;

      if (stats_analysis.status === 200) {
        emotional_ai_stats['analysis_report'] = stats_analysis['stats'];
        emotional_ai_stats['plot'] = stats_analysis['base64_plot'];
        // logger.info(`Emotional ai stats analysed successfully!`, { metadata: logMeta });
      } else {
        emotional_ai_stats['error'] = "Emotional stats not available";
        // logger.error(`Emotional ai stats analysis failed!`, { metadata: logMeta });
      }
    }
    
    profile['emotional_ai'] = emotional_ai_stats;
    await profile.save();

    // logger.info(`Emotional-ai stats submission successfully!`, { metadata: logMeta });

    return res.status(200).send({
      status: 200,
      message: "Emotional-ai stats submission successfully!"
    });

  } catch (error) {
    let logMeta = {                      
      action_by: profileId,
      error: error.message  
    };

    // logger.error(`Emotional-ai stats submission failed!`, { metadata: logMeta });

    return res.status(400).send({
      status: 400,
      message: "Emotional-ai stats submission failed!",
      error: error.message
    });
  }
});


// fetch profile emotion plot
app.get('/api/v2/webrtc/emotional-ai/plot/:profile_id', async (req,res) => {
  
  let profileId = req.params.profile_id;
  try {
    
    let profile = await Profile.findById({ _id: profileId});
    if(!profile){
      throw new Error("Unable to fetch profile stats!");
    } 
    
    let logMeta = {                      
      action_by: profileId
    }
    const buffer = Buffer.from(profile.emotional_ai.plot, "base64");
    
    res.type('png');
    
    // logger.info(`Emotion-ai plot fetched successfully!`, { metadata: logMeta});
    
    return res.status(200).send(buffer);
    
  } catch (error) {
         
    let logMeta = {                      
      action_by: profileId ,
      error: error  
    }

    // logger.error(`Emotion-ai plot fetched failed!`, { metadata: logMeta});

    return res.status(400).send({
      status: 400,
      error: error.message
    })
  }
})

// fetch profile emotion plot
app.get('/api/v2/webrtc/profiles', async (req,res) => {
  try {
    let profiles = await Profile.find({})
    .sort({ created_at: -1 })
    .limit(1); 
    if(!profiles){
      throw new Error("Unable to fetch profile stats!");
    } 
    return res.status(200).send({
      status: 200,
      data: profiles
    })
    
    
  } catch (error) {
    return res.status(400).send({
      status: 400,
      error: error.message
    })
  }
})





server.listen(config.port, () => console.log(`Server is running on port ${config.port}`));
