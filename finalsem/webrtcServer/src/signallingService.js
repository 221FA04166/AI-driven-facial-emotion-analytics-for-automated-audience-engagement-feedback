const { addUser, removeUser, getUser, getUsersInRoom } = require('./users')
/** @type {SocketIO.Server} */
let _io;
const MAX_CLIENTS = 2;

/** @param {SocketIO.Socket} socket */
function listen(socket) {
  const io = _io;
  const rooms = io.nsps['/'].adapter.rooms;

  socket.on('join', function (options) {

    let numClients = 0;
    if (rooms[options.room]) {
      numClients = rooms[options.room].length;
    }

    if (numClients === 0) {
      options.host = true;
      socket.emit('host', true)
    }

    if (numClients < MAX_CLIENTS) {

      socket.on('ready', function (userDetails) {
        const user = addUser({ id: socket.id, videoStatus: userDetails.videoStatus, audioStatus: userDetails.audioStatus, ...options })
        socket.broadcast.to(options.room).emit('ready', user);
      });

      socket.on('offer', function (id, message) {
        const user = getUser(socket.id)
        socket.to(id).emit('offer', user, message);
      });

      socket.on('answer', function (id, message) {
        socket.to(id).emit('answer', socket.id, message);
      });

      socket.on('candidate', function (id, message) {
        socket.to(id).emit('candidate', socket.id, message);
      });

      socket.on('disconnect', function () {
        socket.broadcast.to(options.room).emit('bye', socket.id);
      });
      socket.join(options.room);

      socket.on('video-pause-status', function (status) {
        const user = getUser(socket.id)
        user.videoStatus = status
        socket.broadcast.to(options.room).emit('video-pause-status', user, status)
      })

      socket.on('audio-mute-status', function (status) {
        const user = getUser(socket.id)
        user.audioStatus = status
        socket.broadcast.to(options.room).emit('audio-mute-status', user, status)
      })

      socket.on('video-off-thumbnail', function (status) {
        const user = getUser(socket.id)
        socket.broadcast.to(options.room).emit('video-off-thumbnail', user, status)
      }
      )
      //Name Modification while joining room
      socket.on('name-modification', function (uname) {
        options.uname = uname
        let user = getUser(socket.id)
        if (user) user.uname = uname
        socket.broadcast.to(options.room).emit('name-modification', uname, user)
      })


      socket.on('hangup-remote-call', function (status){
        // if(numClients < 2){
          socket.broadcast.to(options.room).emit('hangup-remote-call', status)
        // }else{
          // status = false
          // socket.broadcast.to(options.room).emit('hangup-remote-call', status)
        // }

      })

      //whiteboard server request
      socket.on('whiteboard-request-status', function (url) {
        socket.broadcast.to(options.room).emit('whiteboard-request-status', url)
      })

      //Annotation dialog request status
      socket.on('annotation-request-status', function (status) {
        socket.broadcast.to(options.room).emit('annotation-request-status', status)
      })

      //Annotation dialog response status
      socket.on('annotation-response-status', function (status) {
        socket.broadcast.to(options.room).emit('annotation-response-status', status)
      })

      socket.on('send-emotional-ai-stats',function (stats){
        socket.broadcast.to(options.room).emit('receive-emotional-ai-stats', stats)
      })

    } else {
      socket.emit('full', options.room);
    }

  });
}

/** @param {SocketIO.Server} io */
module.exports = function (io) {
  _io = io;
  return { listen };
};


