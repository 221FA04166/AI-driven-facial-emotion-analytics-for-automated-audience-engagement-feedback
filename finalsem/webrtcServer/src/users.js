const users = []

const addUser = ({ id, uname, room, videoStatus = false ,audioStatus = false,host }) => {
    // Clean the data
    uname = uname;
    id=id;
    room=room;
    videoStatus = videoStatus;
    audioStatus = audioStatus;
    host = host
    // Store user
    const user = { id, uname, room, videoStatus, audioStatus, host }
    users.push(user)

    return user
}

// const removeUser = (id) => {
//     const index = users.findIndex((user) => user.id === id)

//     if (index !== -1) {
//         return users.splice(index, 1)[0]
//     }
// }

const getUser = (id) => {
    
    let utemp = users.find((user) => user.id === id);
    return utemp;
}

// const getUsersInRoom = (room) => {
//     room = room.trim().toLowerCase()
//     return users.filter((user) => user.room === room)
// }

module.exports = {
    addUser,
    // removeUser,
    getUser
    // getUsersInRoom
}