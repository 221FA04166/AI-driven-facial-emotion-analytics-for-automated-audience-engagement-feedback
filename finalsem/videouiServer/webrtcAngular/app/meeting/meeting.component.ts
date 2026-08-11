import { ChangeDetectorRef, ElementRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SocketioService } from '../socketio.service';
import { ViewEncapsulation } from '@angular/core';
import * as $ from 'jquery';
import { OnDestroy } from '@angular/core';
import { partitionArray } from '@angular/compiler/src/util';
declare var Draggabilly: any;
declare const faceapi: any;
import adapter from 'webrtc-adapter';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-meeting',
  templateUrl: './meeting.component.html',
  styleUrls: ['./meeting.component.css'],
  encapsulation: ViewEncapsulation.None,
  providers: [SocketioService]
})



export class MeetingComponent implements OnInit, OnDestroy  {
  static socket

  static async validateRoomSession(session_id: string){
    
    let options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        roomid: window.location.pathname.replace("/meeting/", "")

      },
      
    }
    
    try {
    
      let response = await fetch(environment.backendUrl + `/validateRoom/${session_id}` , options); 
      const myJson = await response.json();
     
      if(myJson.status === false){
        throw new Error()
      }
      return true;
    } catch (error) {  
        return false;
    }
    
  }
  static async profiles(session_id: string, host:boolean, uname:string){
    let name=uname;

    let options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        roomid: window.location.pathname.replace("/meeting/", "")

      },
      body : JSON.stringify({
        "first_name": name,
        "last_name": " ",
       }),
     
    }
    
    try {
      
      let response = await fetch(environment.backendUrl + `/session/${session_id}/${host}` , options) 
      const myJson = await response.json();
      if(myJson.status != 200){
        throw new Error("profile creation failed")
      }
      window.sessionStorage.setItem('covniaIO.webrtc.profileId', myJson.profile._id);      
      return true;
    } catch (error) {  
        return false;
    }
    
  }
  // environment.backendUrl + '/validateRoom/' + ${session_id} ,options
  static async destroyRoomSession(session_id: string){
    let options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        roomid: window.location.pathname.replace("/meeting/", "")

      },
      
    }
    
    try {
    
      let response = await fetch(environment.backendUrl + `/destroyRoom/${session_id}` , options) 
      const myJson = await response.json();
      if(myJson.status === false){
        throw new Error()
      }
      return true;
    } catch (error) {  
        return false;
    }
  }

  static async postEmotionalAiStats(stats: Array<any>){    
    let profile_id = window.sessionStorage.getItem('covniaIO.webrtc.profileId')
    let options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({emotional_ai_stats: stats})
      
    }
    
    try {
    
      let response = await fetch(environment.backendUrl + `/emotional-ai/${profile_id}` , options) 
      const myJson = await response.json();
      if(myJson.status === false){
        throw new Error()
      }
      return true;
    } catch (error) {  
        return false;
    }
  }

  constructor(private ss: SocketioService, private cdRef: ChangeDetectorRef, private elementRef: ElementRef, private router: Router) { 
   
    MeetingComponent.socket = ss.socket;
  
    
    
  }
  ngOnDestroy(): void {
    
  }


  public mute: (ele) => void;
  public hi: (event) => void;
  public hii: (event) => void;
  public pause: (ele) => void;
  public startCapture: () => void;
  public hangup: () => void;
  public leave_call: () => void;
  public local_video_play: () => void;
  public local_audio_play: () => void;
  public whiteboard: () => void;
  public annotation: () => void;
  public save: () => void;
  // public videoSet: () => void;
  public audioSet: () => void;
  public back_end: () => void;
  showModal():void {
    $("#myModal").modal('show');
  }
  sendModal(): void {
    //do something here
    this.hideModal();
  }
  hideModal():void {
    document.getElementById('close-modal').click();
  }

  ngOnInit(): void {
  
  const urlParams = new URLSearchParams(window.location.search);
  const session_id = urlParams.get('session_id');
      
  if(session_id.length){
    MeetingComponent.validateRoomSession(session_id).then( res => {
      sessionStorage.clear();
    
      
    if(res === true){
      let client_datapoint: Array<any>  = [];
      let self_datapoint: Array<any> = [];
      const localVideo = document.querySelector<HTMLVideoElement>('.localVideo');
      const remoteVideos = document.querySelector('.remoteVideos');
      const join_form = document.querySelector('.join_form');
      const full_screen = document.querySelector('.full_screen');
      const left_call_text = document.querySelector('.left_call_text');
      const video_off_name = document.querySelector('.video_off_name'); 
      const localVideoTemp1 = document.querySelector('.localVideoTemp1');
      const local_audio = document.querySelector('.local_audio');
      const btn_minimize = document.querySelector('.btn_minimize');
      const main_remote = document.querySelector('.main_remote');
      const dragX = document.querySelector('.dragX');
      const wrapperdivclass=document.querySelector("wrapperdivclass");
      var videoStatus = false;
      var peerConnections = {}, userMedia,host = false;
      let room = !location.pathname.substring(1) ? 'home' : location.pathname.substring(1);
      let getUserMediaAttempts = 5;
      let gettingUserMedia = false;
      var start;
      var stop;
      var div;
      var uname;
      var draggie;
      var request_w;
      var remoteUname;
      var audio = false;
      var video = false;
      var cobrowsingShareLink = false;
      var form;
      /** @type {MediaStreamConstraints} */
      var constraints = {
      audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
      },
      video: {
          facingMode: "user"
      }
      };
    

      /** @type {RTCConfiguration} */
      const config = {
        'iceServers': [
            {'urls': ['turn:dev.covnia.io'],
            'username': "root",
            'credential': "root"}
        ]
      };
    
     
      function CustomAlert(){
      this.alert = function(message,title){
          document.body.innerHTML = document.body.innerHTML + '<div id="dialogoverlay"></div><div id="dialogbox" class="slit-in-vertical"><div><div id="dialogboxhead"></div><div id="dialogboxbody">This is a custom alert without heading.</div><div id="dialogboxfoot"></div></div></div>';

          let dialogoverlay = document.getElementById('dialogoverlay');
          let dialogbox = document.getElementById('dialogbox');
          
          let winH = window.innerHeight;
          dialogoverlay.style.height = winH+"px";
          
          dialogbox.style.top = "20px";
          dialogbox.style.transform = "translateY(-50%)";

          dialogoverlay.style.display = "block";
          dialogbox.style.display = "block";
          
          document.getElementById('dialogboxhead').style.display = 'block';

          if(typeof title === 'undefined') {
          document.getElementById('dialogboxhead').style.display = 'none';
          } else {
          document.getElementById('dialogboxhead').innerHTML = '<i class="fa fa-exclamation-circle" aria-hidden="true"></i> '+ title;
          }
          document.getElementById('dialogboxbody').innerHTML = message;
          document.getElementById('dialogboxfoot').innerHTML = '<a class="pure-material-button-contained active" href="http://dev.covnia.io/">Exit</a>';
      }
      
      this.ok = function(){
          document.getElementById('dialogbox').style.display = "none";
          document.getElementById('dialogoverlay').style.display = "none";
      }
      }

      let customAlert = new CustomAlert();
      this.ss.socket.on('full', function (room) {
      customAlert.alert('You are not allowed here! To make a call just click on exit')
      });

      this.ss.socket.on('bye', function (id) {
      handleRemoteHangup(id);
      });


      if (room && !!room) {
          this.ss.socket.emit('join', {
              uname,
              room,
              host
          });
      }

    window.onunload = window.onbeforeunload =async function () {
      updateBrowserSessionOnDisconnect();
      await MeetingComponent.socket.emit('hangup-remote-call',true)

      if(host){
        await MeetingComponent.destroyRoomSession(session_id).then( res => {
          if(res)
          this.ss.socket.close()
    
        })
        
        
      }else{

        this.ss.socket.close()
      }
    };
    
    this.ss.socket.on('host', function (isHost) {
      host = isHost;
    })
    
    
    var newOffer;
    this.ss.socket.on('ready',async  (user) => {
     
    if (!(localVideo instanceof HTMLVideoElement) || !localVideo.srcObject) {
        return;
    }
    
    const peerConnection = new RTCPeerConnection(config);
    peerConnections[user.id] = peerConnection;
    newOffer = true;
    makeOffer = false;
    let remoteVideo = false;

    
    if (localVideo instanceof HTMLVideoElement) {
        
        (<MediaStream>localVideo.srcObject).getTracks().forEach(track => {
            peerConnection.addTrack(track,<MediaStream>localVideo.srcObject);
        });
        
        
        if(!(<MediaStream>localVideo.srcObject).getVideoTracks()[0]){
       
          (<MediaStream>localVideo.srcObject).addTrack(pVt);
          (<MediaStream>localVideo.srcObject).getVideoTracks().forEach(track => {
            peerConnection.addTrack(track,(<MediaStream>localVideo.srcObject))
          });
          
        
          let sender = peerConnection.getSenders().find(function (s){
            if(s.track !== null){ 
            return s.track.kind == (<MediaStream>localVideo.srcObject).getVideoTracks()[0].kind
            }
          });
        
        
          peerConnection.removeTrack(sender) ;
      //  console.log('sender',sender);
       
        (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0])
          
          // console.log(peerConnection.getTransceivers());
        }

     
    }

    peerConnection.onicecandidate =  (event) => {
    
        try {
          if (event.candidate ) {
            var candidate = new RTCIceCandidate(event.candidate);
            MeetingComponent.socket.emit('candidate', user.id, candidate)
        
          }
        } catch (error) {
          // console.log(error);
          
        }
    }

    peerConnection.onnegotiationneeded = async () => {
        const offer = await peerConnection.createOffer();
        await peerConnection.setLocalDescription(offer);
    
        if(makeOffer){
          MeetingComponent.socket.emit('answer', user.id, offer)
          return;
        }
        else if(newOffer){
          MeetingComponent.socket.emit('offer', user.id, offer)
          newOffer = false;
        } 
    }; 
    
    peerConnection.ontrack = (event) => { 
      if(!remoteVideo) handleRemoteStreamAdded(event.streams[0], user);
      remoteVideo = true;
    }

    peerConnection.onicecandidateerror = (event) => {
        // console.log("onicecandidateerror",event);
    }

    peerConnection.onicegatheringstatechange = () => {
        // console.log(peerConnection.iceGatheringState);
    }



    peerConnection.oniceconnectionstatechange = () => {
      
        switch(peerConnection.iceConnectionState) {
          case "closed":
          // case "failed":
          //   handleRemoteHangup(user.id);
          //   break;
          case "connected":
            // console.log("connected");
            break;
        }
        
    }

    

    peerConnection.onsignalingstatechange = () => {
     
        switch(peerConnection.signalingState) {
          // case "closed":
          //   handleRemoteHangup(user.id);
          //   break;
          case "stable":
            // console.log("ICE negotiation complete");
        }
    }
    });

    var des,makeOffer = false;
    this.ss.socket.on('offer',async function (user, description) {
    const peerConnection = new RTCPeerConnection(config);
    peerConnections[user.id] = peerConnection; 
    let remoteVideo = false;

  
    
    if (localVideo instanceof HTMLVideoElement) {
      (<MediaStream>localVideo.srcObject).getTracks().forEach(track => {
            peerConnection.addTrack(track, (<MediaStream>localVideo.srcObject));
        });
        
    } 

    if(!(<MediaStream>localVideo.srcObject).getVideoTracks()[0]){
     
      (<MediaStream>localVideo.srcObject).addTrack(pVt);

      (<MediaStream>localVideo.srcObject).getVideoTracks().forEach(track => {
        peerConnection.addTrack(track,(<MediaStream>localVideo.srcObject));
      });

      let sender = peerConnection.getSenders().find(function (s){
        if(s.track !== null){ 
        return s.track.kind == (<MediaStream>localVideo.srcObject).getVideoTracks()[0].kind
        }
      });
      
      peerConnection.removeTrack(sender);

      (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0])
      
    }

    
    peerConnection.onicecandidate = (event) => {
      
      try {
        if (event.candidate ) {
          var candidate = new RTCIceCandidate(event.candidate);
          MeetingComponent.socket.emit('candidate', user.id, candidate);
        }
      } catch (error) {
        // console.log(error);
        
      }
      
    }


    peerConnection.onnegotiationneeded = async () => {
      
        if(makeOffer){
         
          const offer = await peerConnection.createOffer();
          await peerConnection.setLocalDescription(offer);
          MeetingComponent.socket.emit('answer', user.id, offer)
        
        }
        else if(description.type === 'offer'){
       
          const remoteDesc = new RTCSessionDescription(description);
          await peerConnection.setRemoteDescription(remoteDesc);
          const answer = await peerConnection.createAnswer();
          await peerConnection.setLocalDescription(answer);
          MeetingComponent.socket.emit('answer', user.id, answer)
       

        }    
    } 
    
    peerConnection.ontrack = (event) => { 
        if(!remoteVideo) handleRemoteStreamAdded(event.streams[0], user);
        remoteVideo = true;
    }
    
    
    peerConnection.onicecandidateerror = (event) => {
        // console.log("onicecandidateerror ",event);
    }

    peerConnection.onicegatheringstatechange = (event) => {
        // console.log("onicegatheringstatechange ",peerConnection.iceGatheringState);
    }
    
    
    peerConnection.oniceconnectionstatechange = () => {
      
        switch(peerConnection.iceConnectionState) {
        case "closed":
        // case "failed":
        //     handleRemoteHangup(user.id);
        //     break;
        case "connected":
          
        }
    }

    peerConnection.onsignalingstatechange = () => {
     
        switch(peerConnection.signalingState) {
        // case "closed":
        //     handleRemoteHangup(user.id);
        //     break;
        case "stable":
            // console.log("ICE negotiation complete");
        }
    }    
    });

    this.ss.socket.on('candidate',(id, candidate) => {
     try {
      if (candidate) {
        peerConnections[id].addIceCandidate(candidate);
       }
     } catch (error) {
       
     }
     
    
    });

    this.ss.socket.on('answer',async (id, description) => {
      if(description.type === 'answer') {
          try {
          
            if(peerConnections[id].signalingState === 'have-local-offer'){ 
              const remoteDesc = new RTCSessionDescription(description);
              await peerConnections[id].setRemoteDescription(remoteDesc);
            }
            // else{
            //   console.log(peerConnections[id].getTransceivers()
            //   );
              
            // }

          }catch (e) {
            console.error('Error setting remote description',e);
          }

      }else if(description.type === 'offer'){
          
        try{
            
            const remoteDesc = new RTCSessionDescription(description);
            await peerConnections[id].setRemoteDescription(remoteDesc);
            const answer = await peerConnections[id].createAnswer();
            await peerConnections[id].setLocalDescription(answer);
            MeetingComponent.socket.emit('answer', id, answer)
        } catch (e) {
            console.error("Error in offer by host",e);
        }
      }
    });

    var iconDiv,thumbnail_off;
    //  video
    this.ss.socket.on('video-pause-status',  (user, status) => {
    
    let user_id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase();
   
    iconDiv = user_id + "defaulticon";
    thumbnail_off = user_id + "screen_off1"
   
    if (status === false) {
        (<HTMLImageElement>document.getElementById(thumbnail_off)).style.display = "block";
        (<HTMLImageElement>document.getElementById(iconDiv)).style.display = "block";

    } else {
      (<HTMLImageElement>document.getElementById(thumbnail_off)).style.display = "none";
        (<HTMLImageElement>document.getElementById(iconDiv)).style.display = "none";    
    }

    })

    this.ss.socket.on('video-off-thumbnail',(user, status) => {
    
    let user_id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase();
    iconDiv = user_id + "defaulticon";
    thumbnail_off = user_id + "screen_off1"
    if(status){
      (<HTMLImageElement>document.getElementById(iconDiv)).style.display = "none";
      (<HTMLImageElement>document.getElementById(thumbnail_off)).style.display = "none";
     document.querySelector<HTMLElement>(".videos_display").style.height = "90vh";
    
    }
    else{
      (<HTMLImageElement>document.getElementById(iconDiv)).style.display = "block";
      (<HTMLImageElement>document.getElementById(thumbnail_off)).style.display = "block";
    
        document.querySelector<HTMLElement>(".videos_display").style.height = "90vh";
    
    }
    })
    
    
    // audio
    this.ss.socket.on('audio-mute-status',  (user, status) => {
    let id = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase()+"audio";
    if(status){
        (<HTMLImageElement>document.getElementById(id)).src = "/assets/unmute.svg";
    }
    else{
        (<HTMLImageElement>document.getElementById(id)).src = "/assets/mute.svg";
    }
    })

    this.ss.socket.on('name-modification',  (uName, user) => {
    if(user){
    let id1 = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase()+"name";
    let id2 = user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "thumbnail_text"
    
    document.getElementById(id2).innerHTML=botNameShortCut(uName);
    
    let user_name = document.getElementById(id1).innerHTML;
    if(user_name){
        const Name = uName;
        const userName = Name.replace('!', '');
        document.getElementById(id1).innerHTML=userName;
        }
    }
    })
// video_controls on local video declaration
    var video_div1 = document.createElement("div")
    var local_a = document.createElement("IMG");
     local_a.setAttribute("src", "/assets/video_on.png");
     local_a.setAttribute("id", "local_a");
     var local_controls = document.getElementById("local_a")
    
     local_a.setAttribute("width", "20");
     local_a.setAttribute("height", "20");
     local_a.setAttribute("alt", "audio"); 
     local_a.setAttribute("position", "absolute"); 
     local_a.setAttribute("bottom", "0");
     local_a.setAttribute("left", "0");
     // audio_controls on local video
     var audio_div1 = document.createElement("div")
     var local_v = document.createElement("IMG");
     local_v.setAttribute("src", "/assets/audio_on.png");
     local_v.setAttribute("id", "local_v");
      var local_controls = document.getElementById("local_v")
      local_v.setAttribute("width", "20");
      local_v.setAttribute("height", "20");
      local_v.setAttribute("alt", "audio"); 
      local_v.setAttribute("position", "absolute"); 
      local_v.setAttribute("bottom", "0");
      local_v.setAttribute("left", "0");
// pin and unpin feature
var pin_l = document.createElement("div")
     var pin_img = document.createElement("IMG");
     pin_img.setAttribute("src", "/assets/minimize.png");
     pin_img.setAttribute("id", "pin_img");
      document.getElementById("pin_img")
      pin_img.setAttribute("width", "20");
      pin_img.setAttribute("height", "20");
      pin_img.setAttribute("alt", "audio"); 



    const  getUserMediaSuccess =async (stream) => {
  

    let urlParams = new URLSearchParams(window.location.search);
    let audio_status = urlParams.has('audioStatus')
    let video_status = urlParams.has('videoStatus')

    gettingUserMedia = false;
    
    if (localVideo instanceof HTMLVideoElement) {
        // document.querySelector<HTMLElement>(".invite_sec").style.display = "block";
        document.querySelector<HTMLElement>(".videos_display").style.height = "90vh";
        document.querySelector<HTMLElement>(".localVideoName").innerHTML = " " + uname;
       
        if(form){
      
        videoStatus = false
        
            if(audio){
                let a_icon = document.getElementById('a_img');
                stream.getAudioTracks()[0].enabled = true;
                (<HTMLImageElement>a_icon).src = "/assets/audio_on.png";
                // $("#a_img img").attr("src", "/assets/audio_on.png");
                local_v.setAttribute("src","/assets/audio_on.png")
          
            }else{
                let a_icon = document.getElementById('a_img');
                stream.getAudioTracks()[0].enabled = false;
                (<HTMLImageElement>a_icon).src = "/assets/audio_off.svg";
              
                $("#a_img img").attr("src", "/assets/audio_off.svg");
                local_v.setAttribute("src","/assets/audio_off.svg")
               
            }
        
            if(video){
            
                let v_icon = document.getElementById('v_img');
                stream.getVideoTracks()[0].enabled = true;  
                videoStatus = true;
                (<HTMLImageElement>v_icon).src = "/assets/video_on.png";
                local_a.setAttribute("src","/assets/video_on.png")
               
                
            }else{
                let v_icon = document.getElementById('v_img');
                stream.getVideoTracks()[0].enabled = false;
                stream.getVideoTracks()[0].stop()
                videoStatus = false;
                $("#v_img img").attr("src", "/assets/video_off.svg");
                localVideo.style.display = 'none';
                document.querySelector <HTMLElement>('.localVideoTemp').style.display = 'flex';
                (<HTMLImageElement>v_icon).src = "/assets/video_off.svg";
                local_a.setAttribute("src","/assets/video_off.svg")
              
            }

        }
        else if(audio_status || video_status){
       
          videoStatus = false
          let audio = urlParams.get('audioStatus')
          let video = urlParams.get('videoStatus')
      
          if(audio === 'true'){
      
              let a_icon = document.getElementById('a_img');
              stream.getAudioTracks()[0].enabled = true;
              (<HTMLImageElement>a_icon).src = "/assets/audio_on.png";

              local_v.setAttribute("src","/assets/audio_on.png")
             
          }
          else if(audio === 'false'){
              
            let a_icon = document.getElementById('a_img');
            stream.getAudioTracks()[0].enabled = false;
            (<HTMLImageElement>a_icon).src = "/assets/audio_off.svg";
            $("#a_img img").attr("src", "/assets/audio_off.svg");
            local_v.setAttribute("src","/assets/audio_off.svg")
           
          }
            
          if(video === 'true'){
            
            let v_icon = document.getElementById('v_img');
            stream.getVideoTracks()[0].enabled = true;  
            videoStatus = true;
            (<HTMLImageElement>v_icon).src = "/assets/video_on.png";
            local_a.setAttribute("src","/assets/video_on.png")
          }
          else if(video === 'false'){
              
            let v_icon = document.getElementById('v_img');
            stream.getVideoTracks()[0].enabled = false;
            stream.getVideoTracks()[0].stop()
            videoStatus = false;
            $("#v_img img").attr("src", "/assets/video_off.svg");
            localVideo.style.display = 'none';
            document.querySelector <HTMLElement>('.localVideoTemp').style.display = 'flex';
            (<HTMLImageElement>v_icon).src = "/assets/video_off.svg";
            local_a.setAttribute("src","/assets/video_off.svg")
          }
            
         
        }
        else{
            videoStatus = true;
        }
        
        
        !localVideo.srcObject && (localVideo.srcObject = stream); 
        if(!videoStatus){
          pVt = (<MediaStream>localVideo.srcObject).getVideoTracks()[0];
          (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0])
        } 
     
        
    //  localvideo color
    let backgroundColor = randomColor();
    let textCenteredDiv1 = document.createElement("div");

    textCenteredDiv1.style.height = "150px";
    textCenteredDiv1.style.width = "180px";
    textCenteredDiv1.style.background = backgroundColor;
    textCenteredDiv1.style.borderRadius = "5px";

    textCenteredDiv1.style.textAlign = "center";
    let textCenteredDivText1 = document.createElement("span");
    textCenteredDivText1.setAttribute("id","thumbnail_text")
    textCenteredDivText1.style.height = "150px";
    textCenteredDivText1.style.width = "180px";
    textCenteredDivText1.style.fontSize = "40px";
    textCenteredDivText1.style.color = "#fff";
    textCenteredDivText1.style.textTransform = "uppercase";
    textCenteredDivText1.style.display = "grid";

    textCenteredDivText1.style.alignItems = "center";
    textCenteredDivText1.innerHTML = botNameShortCut(uname);


    textCenteredDiv1.appendChild(textCenteredDivText1);


    localVideoTemp1.appendChild(textCenteredDiv1);


    }

    var user;
    if(!videoStatus){
        user = {
        uname: uname,
        audioStatus : stream.getAudioTracks()[0].enabled,
        videoStatus : false
        }
    }else{
        user = {
        uname: uname,
        audioStatus : stream.getAudioTracks()[0].enabled,
        videoStatus : stream.getVideoTracks()[0].enabled
        }
    }
    this.ss.socket.emit('name-modification', uname)
    this.ss.socket.emit('ready',user);
    }



    var wrapperDiv;
    var screen_off1;
    // remote vide
    const handleRemoteStreamAdded = async (stream, user) => {
      // dragging

      var elem = document.querySelector('.dragX');
   main_remote.setAttribute("class","main_wrapper")
    const remoteVideo = document.createElement('video');

    if(remoteVideo.srcObject) return

// remoteVideos.setAttribute("id","exampleImage")
    // remote video wrapper div
    wrapperDiv = document.createElement("div");
    screen_off1=document.createElement("div");
    
    wrapperDiv.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase())
    wrapperDiv.style.overflow="hidden";
    wrapperDiv.setAttribute("class","wrapperdivclass")
  
    remoteVideo.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase());
    remoteVideo.setAttribute("playsinline", "true");
    remoteVideo.setAttribute("class", "remote_video");
    remoteVideo.setAttribute("autoplay", "true");
    remoteUname=user.uname;
    remoteVideo.setAttribute("name", user.uname);    
    remoteVideo.setAttribute("isHost",user.host);
    wrapperDiv.appendChild(remoteVideo);

    screen_off1.setAttribute("id",user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "screen_off1")
    wrapperDiv.appendChild(screen_off1)
    screen_off1.setAttribute("class","th_off")
    screen_off1.style.position="absolute";
    screen_off1.style.background="#000";
    screen_off1.style.width="100%";
    screen_off1.style.height="100%";
    screen_off1.style.top="0"
    
    // Adding default icon to remote video when video is off
    div = document.createElement("div");
    
    div.setAttribute("id", user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "defaulticon");
    
    // video thumbnail control
    let user_id = user.id.slice(2).replace(/[^a-zA-Z]+/g, "").toLowerCase();
    iconDiv = user_id + "defaulticon";
    if (user.videoStatus == false) {
        div.style.display = "block";
        screen_off1.style.display="block"
    
    } else{
        div.style.display = "none";
        screen_off1.style.display="none"
    
    }
        
    // audio icon control
    var x = document.createElement("IMG");
    x.setAttribute("id",user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase()+"audio")
    if (user.audioStatus == false) {
    
        x.setAttribute("src", "/assets/mute.svg");
    
    } else{
        x.setAttribute("src", "/assets/unmute.svg");
    
    }
        
    //  thumbnail
    div.style.backgroundRepeat = 'no-repeat';
    div.style.backgroundPosition = "center";
    div.style.height = "100%";
    div.style.width = "100%";
    div.style.top = "0px";
    div.style.position = "absolute";
    div.style.backgroundSize = "200px";
    let backgroundColor = randomColor();
    
    let textCenteredDiv = document.createElement("div");
    textCenteredDiv.setAttribute("class", "remote_thumbnail")
    textCenteredDiv.style.top = "50%";
    textCenteredDiv.style.left = "50%";
    textCenteredDiv.style.transform = "translate(-50%, -32%)";
    textCenteredDiv.style.position = "absolute";
    textCenteredDiv.style.textAlign = "center";

    
    textCenteredDiv.style.height = "150px";
    textCenteredDiv.style.width = "180px";
    textCenteredDiv.style.borderRadius = "5px";
    textCenteredDiv.style.background = backgroundColor;


    textCenteredDiv.style.textAlign = "center";


    let textCenteredDivText = document.createElement("span");
    textCenteredDivText.setAttribute("id",user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase() + "thumbnail_text");
    textCenteredDivText.setAttribute("class","remote_thumbnailtext");
    textCenteredDivText.style.height = "150px";
    textCenteredDivText.style.width = "180px";
    textCenteredDivText.style.fontSize = "40px";
    textCenteredDivText.style.color = "#fff";
    textCenteredDivText.style.textTransform = "uppercase";
    textCenteredDivText.style.display = "grid";

    textCenteredDivText.style.alignItems = "center";
    textCenteredDivText.innerHTML = botNameShortCut(user.uname);
    

    // textCenteredDiv.appendChild(textCenteredDiv10)
    textCenteredDiv.appendChild(textCenteredDivText);

    div.appendChild(textCenteredDiv);
    
    wrapperDiv.appendChild(div);

    var test_div = document.createElement("div")
    div = document.createElement("div");
    div.setAttribute("id",user.id.replace(/[^a-zA-Z]+/g, "").toLowerCase()+"name")
    // div.style.zIndex = "1";
    // localaudio and localvideo controols
     video_div1.appendChild(local_a)
     local_audio.appendChild(video_div1);
     video_div1.style.position="absolute";
     video_div1.style.left="35px";
     video_div1.style.bottom="10px";
     audio_div1.appendChild(local_v)
     local_audio.appendChild(audio_div1);
     audio_div1.style.position="absolute";
     audio_div1.style.left="10px";
     audio_div1.style.bottom="10px";
    // pin
    pin_l.appendChild(pin_img)
    local_audio.appendChild(pin_l);
    pin_l.style.position="absolute";
    pin_l.style.right="10px";
    pin_l.style.top="10px";
   

    div.style.padding = "0px 7px"
    div.style.color = "#ffffff";
    div.style.borderRadius = "4px";
    div.style.fontSize = "22px";
    div.style.height = "31px";
    div.setAttribute("class","text_name")
    div.style.marginLeft = "50px"
    div.style.textTransform = "capitalize"
    div.style.fontFamily = "'DM Sans', sans-serif";
    div.style.fontWeight = "normal"
    test_div.appendChild(div)
    test_div.appendChild(div);
    // host
    if(user.host){
        var host_div = document.createElement("div");
        host_div.setAttribute("class","host_text");
        host_div.innerHTML = "(Host)"
        host_div.style.color="#fff"
        test_div.append(host_div)
    }
    div.innerHTML = user.uname;

    //  audio
    //  audio
    var audio_div = document.createElement("div")
    x.style.marginLeft = "10px";
    x.setAttribute("width", "20");
    x.setAttribute("height", "20");
    x.setAttribute("alt", "audio");  
    x.setAttribute("class","aud_icon");
    audio_div.appendChild(x);
    test_div.appendChild(audio_div)
    test_div.style.position="absolute";
    test_div.setAttribute("id","remote_text")
    test_div.style.top="100px"
    test_div.style.display="flex"
    test_div.style.alignItems="center";

    // let username=uname
    // document.querySelector(".localVideoName").innerHTML = "  " + username + "!";
    
    // Adding remote video element to wrapper div
    remoteVideo.srcObject = stream;
    // startEqualizer(stream);
    wrapperDiv.appendChild(test_div)
    remoteVideos.appendChild(wrapperDiv);
   
   
    // time display
    document.querySelector<HTMLElement>(".time_sec").style.display = "block";
    (<HTMLInputElement>document.querySelector(".sharing")).disabled = false;
    document.querySelector<HTMLElement>(".sharing").style.cursor = "pointer";
    document.querySelector<HTMLElement>(".sharing img").style.cursor = "pointer";
    document.querySelector<HTMLElement>(".screen_Pointer").style.cursor = "pointer";
    document.querySelector<HTMLElement>(".sharing img").style.opacity = "1";
    document.querySelector<HTMLElement>(".sharing").style.opacity = "1";
    document.querySelector<HTMLElement>(".screen_Pointer").style.opacity = "1";
    // remote videos
    dragX.classList.add("dragX1");
    dragX.classList.add("start");
    

    if (remoteVideos.querySelectorAll("video").length === 1) {
        remoteVideos.setAttribute("class", "one remoteVideos grid-container");
        document.querySelector<HTMLElement>(".localVideoTemp1 div").style.height = "150px";
        document.querySelector<HTMLElement>(".localVideoTemp1 span").style.height = "150px";
        document.querySelector<HTMLElement>(".videos_display").style.height = "90vh"
        document.querySelector<HTMLElement>(".localVideoTemp div").style.borderRadius = "5px";
        document.querySelector<HTMLElement>(".localVideoTemp1").style.borderRadius = "0%";
        document.querySelector<HTMLElement>(".end_button").style.display = "none";
        document.querySelector<HTMLElement>(".end_button_fixed").style.display = "block";
        document.querySelector<HTMLElement>(".remoteVideos").style.height = "100%";
        // document.querySelector<HTMLElement>(".invite_sec").style.display = "none";
        var elem = document.querySelector('.dragX');
        draggie = new Draggabilly( elem, {
          // options...
          containment: true
        });
        draggie.enable();
        remoteVideos.classList.add("start2");
        document.querySelector('.start').addEventListener('dblclick', enlarge );
    } else {
        remoteVideos.setAttribute("class", "remoteVideos grid-container");
    }
    createBrowserSessionOnCall();
    if ($(window).width() < 600) { 
      if(remoteVideos.classList.contains('start2')){
      
        $(".dragX .localVideoTemp").css("top","50%");
        $(".dragX .localVideoTemp").css("transform","none");
        $(".text_name").css("margin-left","22px");
      } 

      $(".dragX1").css("left","30px");
      $(".dragX1").css("top","auto"); 
      $(".localVideo").css("top","auto");
      $(".localVideo").css("transform","none");
      $(".dragX1").css("bottom","18%");
      // $(".dragX1").css("transform","translateX(-50%)");
  // console.log("mobile");
  draggie.disable();
  // draggie.enable();
  document.querySelector('.start').removeEventListener('dblclick', enlarge );
    }
    else{
      // console.log("large");
      draggie.enable();
    }
    // profile creation
    await MeetingComponent.profiles(session_id,host,uname);
    }

    function createBrowserSessionOnCall(){
      const urlParams = new URLSearchParams(window.location.search);
      const session_id = urlParams.get('session_id');
      var date_start;
      var runningtrueStatus;
      runningtrueStatus = true;
      date_start =  new Date(Date.now());
      window.sessionStorage.setItem('covniaIO.webrtc.sessionId', session_id);
      window.sessionStorage.setItem('covniaIO.webrtc.name', uname);
      window.sessionStorage.setItem('covniaIO.webrtc.started_on', date_start);
      window.sessionStorage.setItem('covniaIO.webrtc.running', runningtrueStatus);
      }
     
      async function updateBrowserSessionOnDisconnect(){
        try {
          var date_end;
          var runningfalseStatus;
          let statsResponse = await MeetingComponent.postEmotionalAiStats(self_datapoint);
          if(statsResponse){
            self_datapoint = null;
            client_datapoint = null;
          }
          runningfalseStatus = false;
          date_end =  new Date(Date.now());
          window.sessionStorage.setItem('covniaIO.webrtc.running', runningfalseStatus);
          window.sessionStorage.setItem('covniaIO.webrtc.ended_on', date_end);
          window.sessionStorage.setItem('covniaIO.webrtc.duration', newTime);
        } catch (error) {
          console.error('Error while posting stats!');     
        }
        
      }
   
    // dragX.classList.add("dragX2")
    function enlarge(event){
     
      var hasClass = dragX.classList.contains('dragX2');
  
      if(hasClass === true)
      {
        // document.querySelector(".dragX2").addEventListener('dblclick',  function () {
          toggleFullscreen();
      }
        
      dragX.classList.remove("dragX1");
      remoteVideos.classList.add("dragX1");
      // dragX.classList.remove("start");
      
      dragX.classList.add("dragX2");
      remoteVideos.classList.remove("dragX2");
      dragX.classList.add("dragX3");
      document.querySelector<HTMLElement>(".localVideo").style.position = "relative";
      draggie.disable();
      document.querySelector<HTMLElement>(".dragX1 .th_off").style.height = "150px";
      document.querySelector<HTMLElement>(".dragX1 .th_off").style.width = "180px";
      document.querySelector<HTMLElement>(".dragX1 .th_off").style.borderRadius = "5px";
      document.querySelector<HTMLElement>(".dragX1 .remote_thumbnail").style.height = "150px";
      document.querySelector<HTMLElement>(".dragX1 .remote_thumbnail").style.borderRadius = "5px";
      document.querySelector<HTMLElement>(".dragX1 .remote_thumbnail").style.top = "31.2%";
      document.querySelector<HTMLElement>(".dragX1 .remote_thumbnail").style.transform = "translate(-50%,-32.8%)";
      document.querySelector<HTMLElement>(".dragX1 .text_name").style.fontSize = "16px";
      document.querySelector<HTMLElement>(".dragX1 .aud_icon").style.width = "13px";
      document.querySelector<HTMLElement>(".dragX1 .aud_icon").style.marginLeft = "5px";
      document.querySelector<HTMLElement>(".remote_thumbnailtext").style.height = "150px";
      document.querySelector<HTMLElement>(".dragX1 .remote_thumbnail").style.borderRadius = "5px";
      document.querySelector<HTMLElement>(".localVideoTemp1 div").style.height = "150px";
      document.querySelector<HTMLElement>(".localVideoTemp1 span").style.height = "150px";
      document.querySelector<HTMLElement>(".localVideoTemp div").style.borderRadius = "5px";
      document.querySelector<HTMLElement>(".dragX1 .text_name").style.marginLeft = "6px";
      document.querySelector<HTMLElement>(".dragX1 .text_name").style.height = "35px";
      document.querySelector<HTMLElement>(".dragX1 .text_name").style.marginTop = "13px";
     
     
      var hasClass2 = remoteVideos.classList.contains('start2');
      if(dragX.classList.contains('dragX3'))
  {
    document.querySelector('.start2').addEventListener('dblclick', normal_pos, false);
  }  
  else{
 
    document.querySelector('.start2').removeEventListener('dblclick', normal_pos)
  }
  event.stopPropagation();
    }
function normal_pos(event){
 
    document.querySelector('.start2').removeEventListener('dblclick', normal_pos );
  
 
  remoteVideos.classList.remove("dragX1");
  // remoteVideos.classList.remove("start2");
  dragX.classList.add("dragX1");
 
  dragX.classList.remove("dragX2")
 
  remoteVideos.classList.add("dragX2");
  document.querySelector<HTMLElement>(".remoteVideos .th_off").style.height = "100%";
  document.querySelector<HTMLElement>(".remoteVideos .th_off").style.width = "100%";
  document.querySelector<HTMLElement>(".remoteVideos .th_off").style.borderRadius = "0%";
  document.querySelector<HTMLElement>(".remoteVideos .remote_thumbnail").style.height = "150px";
  document.querySelector<HTMLElement>(".remoteVideos .remote_thumbnail").style.borderRadius = "5px";
  document.querySelector<HTMLElement>(".remoteVideos .remote_thumbnail").style.top = "50%";
  document.querySelector<HTMLElement>(".remoteVideos .remote_thumbnail").style.transform = "translate(-50%,-32%)";
  document.querySelector<HTMLElement>(".remote_thumbnailtext").style.height = "150px";
  document.querySelector<HTMLElement>(".localVideoTemp1 div").style.height = "150px";
  document.querySelector<HTMLElement>(".localVideoTemp1 span").style.height = "150px";
  document.querySelector<HTMLElement>(".localVideoTemp div").style.borderRadius = "5px";
  draggie.enable();
  document.querySelector<HTMLElement>(".text_name").style.marginLeft = "50px";
  document.querySelector<HTMLElement>(".aud_icon").style.width = "20px";
  document.querySelector<HTMLElement>(".aud_icon").style.marginLeft = "10px";
  document.querySelector<HTMLElement>(".text_name").style.height = "31px";
  document.querySelector<HTMLElement>(".text_name").style.marginTop = "0px";
  document.querySelector<HTMLElement>(".text_name").style.fontSize = "22px";
  // document.querySelector<HTMLElement>(".host_text").style.fontSize = "16px";
  document.querySelector<HTMLElement>(".localVideo").style.position = "absolute";
  document.querySelector<HTMLElement>(".dragX").style.left = "50px";
  document.querySelector<HTMLElement>(".dragX").style.bottom = "50px";
  document.querySelector<HTMLElement>(".dragX").style.top = "auto";
  event.stopPropagation();
  
  
}

if(local_a){

  local_a.addEventListener('click', localcontrolv);
}
function localcontrolv(){
  local_video_play()
}
if(local_v){
  local_v.addEventListener('click', localcontrola);
}
function localcontrola(){
  local_audio_play()
}
if(pin_img){
  pin_img.addEventListener('click', pinopen);
}
var textCenteredDivm = document.createElement("div");
var textCenteredDivTextm = document.createElement("span");
function pinopen(){
 
  $(this).toggleClass('btn-plus');
  $(".dragX").slideToggle(300);
  document.querySelector<HTMLElement>(".btn_minimize").style.display = "block";
  let backgroundColor = randomColor();
  
  textCenteredDivm.setAttribute("id","medium_icon")
  textCenteredDivm.style.height = "60px";
  textCenteredDivm.style.width = "60px";
  textCenteredDivm.style.background = backgroundColor;
  textCenteredDivm.style.borderRadius = "50%";

  textCenteredDivm.style.textAlign = "center";
  
  textCenteredDivTextm.setAttribute("id","thumbnail_text")
  textCenteredDivTextm.style.height = "60px";
  textCenteredDivTextm.style.width = "60px";
  textCenteredDivTextm.style.fontSize = "20px";
  textCenteredDivTextm.style.color = "#fff";
  textCenteredDivTextm.style.textTransform = "uppercase";
  textCenteredDivTextm.style.display = "grid";

  textCenteredDivTextm.style.alignItems = "center";
  textCenteredDivTextm.innerHTML = botNameShortCut(uname);
  textCenteredDivm.appendChild(textCenteredDivTextm);
  btn_minimize.appendChild(textCenteredDivm)
}

 

$(".btn_minimize").click(function(user){
  // $(this).toggleClass('btn-plus');
  $(".dragX").slideToggle();
  document.querySelector<HTMLElement>(".btn_minimize").style.display = "none";
});



    const getUserMediaError = (error) => {
  
    alert("Camera is not available!")
    gettingUserMedia = false;
    (--getUserMediaAttempts > 0) && setTimeout(getUserMediaDevices, 1000);
    }

    const getUserMediaDevices =async () =>  {
    if (localVideo instanceof HTMLVideoElement ) {
        if (localVideo.srcObject) {
        getUserMediaSuccess(localVideo.srcObject);
        } else if (!gettingUserMedia && !localVideo.srcObject) {
        
        gettingUserMedia = true;
        
        // Emotional-AI
        Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri('/app/emotional-ai/models/'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/app/emotional-ai/models'),
          faceapi.nets.faceRecognitionNet.loadFromUri('/app/emotional-ai/models'),
          faceapi.nets.faceExpressionNet.loadFromUri('/app/emotional-ai/models')
        ]).then(startVideo).catch(err => {
          console.error("emotional-ai loaded failed");
          
        })
        
          async function startVideo(){
            navigator.mediaDevices.getUserMedia(constraints)
            .then(getUserMediaSuccess)
            .catch(getUserMediaError);
          }
        }
        
    }
    }


    //Emotional-AI
    setInterval(async () => {
      
      if((<MediaStream>localVideo.srcObject) && (<MediaStream>localVideo.srcObject).getVideoTracks()[0] && (<MediaStream>localVideo.srcObject).getVideoTracks()[0].enabled){
        
        
        const canvas = faceapi.createCanvasFromMedia(localVideo)
        // document.body.append(canvas)

        // document.getElementsByClassName('remote_video')[0].appendChild(canvas);

        const displaySize = { width: 600, height: 900 }

        faceapi.matchDimensions(canvas, displaySize)  
        
        const detections = await faceapi.detectAllFaces(localVideo, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceExpressions();
        // self stats
        const resizedDetections = faceapi.resizeResults(detections, displaySize)
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
        faceapi.draw.drawDetections(canvas, resizedDetections)
        self_datapoint.push(detections);
        MeetingComponent.socket.emit('send-emotional-ai-stats', detections);
      }
     
    }, 1000)

    //remote-video-emotional-ai-stats
    this.ss.socket.on('receive-emotional-ai-stats',function(stats){
      if(host){
        //client stats
        client_datapoint.push(stats)
      }
    })


    const handleRemoteHangup = (id) => {
    peerConnections[id] && peerConnections[id].close();
    delete peerConnections[id];
   
   
       
    if (remoteVideos.querySelectorAll("video").length === 1) {
      document.querySelector('.start2').removeEventListener('dblclick', normal_pos, false);
     
        (<HTMLInputElement>document.querySelector(".sharing")).disabled = true;
        document.querySelector<HTMLElement>(".sharing").style.cursor = "not-allowed";
        document.querySelector<HTMLElement>(".sharing img").style.cursor = "not-allowed";
        document.querySelector<HTMLElement>(".screen_Pointer").style.cursor = "not-allowed";
        document.querySelector<HTMLElement>(".sharing img").style.opacity = "0.65";
        document.querySelector<HTMLElement>(".sharing").style.opacity = "0.65";
        document.querySelector<HTMLElement>(".screen_Pointer").style.opacity = "0.65";
        remoteVideos.setAttribute("class", "one remoteVideos");
        document.querySelector("#" + id.replace(/[^a-zA-Z]+/g, "").toLowerCase()).remove();
        draggie.disable()  
        local_audio.removeChild(video_div1);
        local_audio.removeChild(audio_div1);
        // document.querySelector('.dragX1').removeEventListener('dblclick', enlarge );
        // document.querySelector('.dragX1').removeEventListener('dblclick', normal_pos );
        document.querySelector('.start').removeEventListener('dblclick', enlarge );
       
         dragX.classList.remove("dragX1");
        dragX.classList.remove("dragX2");
        dragX.classList.remove("dragX3");
       
      
    } else {
        
        remoteVideos.setAttribute("class", "remoteVideos");
        document.querySelector<HTMLElement>(".remoteVideos video").style.height = "100vh";
        document.querySelector("#" + id.replace(/[^a-zA-Z]+/g, "").toLowerCase()).remove();
    
    }

    
      
    if(!remoteVideos.querySelectorAll("video").length){
        document.querySelector<HTMLElement>(".localVideo").style.bottom = "0";
        document.querySelector<HTMLElement>(".localVideo").style.left = "0";
        document.querySelector<HTMLElement>(".localVideoTemp div").style.borderRadius = "5px";
        document.querySelector<HTMLElement>(".time_sec").style.display = "none";
        document.querySelector<HTMLElement>(".dragX").style.cursor = "auto";
        document.querySelector<HTMLElement>(".localVideo").style.position = "absolute";
        // document.querySelector('.dragX1').removeEventListener('dblclick', enlarge );
      
        // remoteVideos.classList.remove("dragX2")
        // document.querySelector<HTMLElement>(".localVideo").style.objectFit = "contain";
        document.querySelector<HTMLElement>(".localVideoTemp1 div").style.height = "150px";
        document.querySelector<HTMLElement>(".localVideoTemp1 span").style.height = "150px";
        document.querySelector<HTMLElement>(".localVideoTemp1 div").style.width = "180px";
        document.querySelector<HTMLElement>(".localVideoTemp1 span").style.width = "180px";
      
    }
    }

    // getting color
    var randomColors = ["#2D8CFC", "#4D5BC6", "#41A558", "#FB5B67", "#FEA929", "#A355F5"];

    function randomColor() {
     
    var random = randomColors[Math.floor(Math.random() * randomColors.length)];
  
    return random;
   
    }

    function botNameShortCut(name) {
        var matches = name.match(/\b(\w)/g); // ['J','S','O','N']
        var acronym = matches.join(''); // JSON
      
        if(name.match(/Host/g) || name.match(/host/g)){
          if(name.includes(" ")){
            var acronym = acronym.substring(0, 2);
          }
          else{
            var acronym = acronym.substring(0, 1);
          }
        }
        else{
          var acronym = acronym.substring(0, 2);
        }
        return acronym;
       
      }

    function LightenColor(color, percent) {
    var num = parseInt(color.replace("#", ""), 16),
        amt = Math.round(2.55 * percent),
        R = (num >> 16) + amt,
        B = (num >> 8 & 0x00FF) + amt,
        G = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (B < 255 ? B < 1 ? 0 : B : 255) * 0x100 + (G < 255 ? G < 1 ? 0 : G : 255)).toString(16).slice(1);
    };
  
 



getHost();
function getHost() {
   
    let name = window.localStorage.getItem('name');
    if(name != null){
      uname = name;
      window.localStorage.removeItem('name');
      
    }
    else if(window.location.search){
   
      const urlParams = new URLSearchParams(window.location.search);
      const myParam = urlParams.get('name');

      uname = myParam;
      
    }
  } 
if (uname === undefined || uname == "" || uname === null || uname == "null (Host)") {
 form = document.querySelector('.join_form');


        var markup = '<div class="form_modal1"> \
        <h4 class="text-center"> \You are invited for join a video call</h4>\
        <form class="form_class">\
        <input class="form-control" type="text" id="myTextBox" value="" placeholder="Your name">\</input>\
        <h5 id="usercheck" style="color: #c72222; text-align: center; padding-bottom: 6px; font-size: 14px;" >\  Name is mandatory </h5>\<div class="d-flex justify-content-center form_icons">\<div href="" title="Audio" class="tooltip1"> <img src="/assets/audio_off.svg" alt="audio" id ="myImage1" class="join_images" style="cursor: pointer;"></div>\ <div href="" title="video" class="tooltip1"><img src="/assets/video_off.svg"  alt="video" id="myImage2" class="myImage2" style="cursor: pointer;"></div>\</div>\
        <div class="d-flex justify-content-between logo-div mt-3">\<img src="/assets/brand_logo.svg" class="form_logo d-none d-sm-none d-md-block" alt="logo">\
        <div class="d-flex mob_form_btns">\<div class="close_btn button" id="confirm" data-question="Are you sure you want to close the window?" >\No</div>\<button type="submit" class="join_btn">\Join</button>\</div>\
        <img src="/assets/brand_logo.svg" class="form_logo d-block d-sm-block d-md-none mob_form_logo" alt="logo">\
        </div>\
        </form>\
    </div>';
        $(".join_form").append(markup);

form.addEventListener('submit', function (e) {
  
    e.preventDefault();
    uname = (<HTMLInputElement>document.getElementById("myTextBox")).value;
   
    
    if(uname == "" || uname === null || uname == "null (Host)" || uname === undefined){
    // alert("Please enter your Name!")
    document.getElementById('usercheck').style.display = "block";
    return
    }
    // this.ss.socket.emit('name-modification', uname)
   
    getUserMediaDevices();
    document.querySelector<HTMLElement>('.full_video_page').style.display = "block";
    document.querySelector<HTMLElement>('.join_form').style.display = "none";
    // join_form.setAttribute("class", "join_form");
    
}, false);
} else {

document.querySelector<HTMLElement>('.full_video_page').style.display = "block";
document.querySelector<HTMLElement>('.join_form').style.display = "none";
getUserMediaDevices();
// document.querySelector('.join_form').style.display = "none";

}



// whiteboard
this.whiteboard = async () => {
  try {

   
    let data = {
      status : true,
      // myJson,
      uname
      
    }
   
    MeetingComponent.socket.emit('whiteboard-request-status', true, data);

    request_w = document.querySelector('.request_w');
     request_w.setAttribute("id","request_w");
  
     document.querySelector<HTMLElement>(".request_w").style.display="block";
     var markup = '<div class="decline_text r_div"> \<div><img src="/assets/request_path.svg" class="r_path"><div class="m_div"><div><div class="names_div div_n"></div><img src="/assets/join_icon.svg" class="join_icon"></div><div><div class="names_div_r div_n"></div><img src="/assets/join_icon.svg" class="join_icon"></div></div></div><h4 class="text-center mt-0"> \Waiting for approval...</h4>\
    </div>';
    document.getElementById("request_w").innerHTML=markup;

    let backgroundColor = randomColor();
    var names_div = document.querySelector<HTMLElement>('.names_div');
    var names_div_r = document.querySelector<HTMLElement>('.names_div_r');
    var textCenteredDivm_r = document.createElement("div");
    textCenteredDivm_r.setAttribute("id","medium_icon_r");
    textCenteredDivm_r.style.background = backgroundColor;
    var textCenteredDivTextm_r = document.createElement("div")
    textCenteredDivTextm_r.setAttribute("id","thumbnail_text_r");
    textCenteredDivTextm_r.innerHTML = botNameShortCut(data.uname);
    textCenteredDivm_r.appendChild(textCenteredDivTextm_r);
    names_div.append(textCenteredDivm_r);
    var textCenteredDivm_remote = document.createElement("div");
    textCenteredDivm_remote.setAttribute("id","medium_icon_r");
    let backgroundColor1 = randomColor();
    textCenteredDivm_remote.style.background = backgroundColor1;
    var textCenteredDivTextm_rtext = document.createElement("div")
    textCenteredDivTextm_rtext.setAttribute("id","thumbnail_text_r");
    textCenteredDivTextm_rtext.innerHTML = botNameShortCut(remoteUname);
    textCenteredDivm_remote.appendChild(textCenteredDivTextm_rtext);
    names_div_r.append(textCenteredDivm_remote);

  } catch (error) {  
  }
    
}
this.ss.socket.on('whiteboard-request-status',function(url, user){
 
 
  form = document.querySelector('.accept_form');
  form.setAttribute("id","accept_form");
  document.querySelector<HTMLElement>(".accept_form").style.display="block";
//  bg.appendTo(document.body);
      var markup = '<div class="form_modal_w"> \
      <img src="/assets/close_end.svg" class="close_icon" id="close_icon">\
      <div class="name_main_div"><div class="names_div"></div></div>\
      <img src="/assets/join_icon.svg" class="name_main_div join_div">\
      <h4 class="text-center" id="user_text"> \ </h4>\
      <form class="form_class">\
         <div class="d-flex justify-content-center">\
         <div class="d-flex">\<div class="close_b button" id="close_w">\Decline</div>\<div class="join" id="join_w">\Join</div>\</div>\
         </div>\
         </form>\
  </div>';
  document.getElementById("accept_form").innerHTML=markup;
  document.getElementById("user_text").innerHTML=(remoteUname.charAt(0).toUpperCase() + remoteUname.slice(1)) + ' ' + 'requested to join Whiteboard session?';
  let backgroundColor = randomColor();
  var names_div = document.querySelector<HTMLElement>('.names_div');
 
  var textCenteredDivm_j = document.createElement("div");
  textCenteredDivm_j.setAttribute("id","medium_icon_n");
  textCenteredDivm_j.style.background = backgroundColor;
  var textCenteredDivTextm_j = document.createElement("div")
  textCenteredDivTextm_j.setAttribute("id","thumbnail_text_n");
  textCenteredDivTextm_j.innerHTML = botNameShortCut(remoteUname);
  textCenteredDivm_j.appendChild(textCenteredDivTextm_j);
  names_div.append(textCenteredDivm_j);
  var close_icon = document.getElementById("close_icon");
  if(close_icon){
  
    close_icon.addEventListener( "click", function() {
  
      document.querySelector<HTMLElement>(".accept_form").style.display="none";
      document.getElementById("accept_form").innerHTML=' ';
      // document.querySelector<HTMLElement>(".bg").style.display="none";
      let data = {
        status : false,
        // myJson,
        uname
      }
      MeetingComponent.socket.emit('annotation-response-status', data);
    })
  }
  
  var close_whiteboard = document.getElementById("close_w");
  if(close_whiteboard){
  close_whiteboard.onclick= () =>{
 
    document.getElementById("accept_form").innerHTML=' ';
    document.querySelector<HTMLElement>(".accept_form").style.display="none";
  
    let data = {
      status : false,
      // myJson,
      uname
    }
    MeetingComponent.socket.emit('annotation-response-status', data);
  }
  }
  
  var join_whiteboard = document.getElementById('join_w');
    
  if(join_whiteboard){
  join_whiteboard.onclick = async () => {
 
  document.getElementById("accept_form").innerHTML=' ';
  document.querySelector<HTMLElement>(".accept_form").style.display="none";
  
  
  
      let response = await fetch('http://localhost:8083/api/v2/'+session_id, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
   
    
    const myJson = await response.json();
  
    let data = {
      status : true,
      myJson,
      uname
    }
    MeetingComponent.socket.emit('annotation-response-status', data);
    window.open(myJson.url, '', 'width=1920, height=1080');
  }
  }
});

this.ss.socket.on('annotation-response-status',function(data){

  if(!data.status){
    document.getElementById("request_w").innerHTML=' ';
    document.querySelector<HTMLElement>(".request_w").style.display="none";
   var whiteboard_decline = document.querySelector('.whiteboard_decline');
   
    whiteboard_decline.setAttribute("id","whiteboard_decline");
    document.querySelector<HTMLElement>(".whiteboard_decline").style.display="block";
        var markup = '<div class="decline_text"><img src="/assets/close_end.svg" class="close_icon" id="close_icon_w"><div class="name_main_div"><div class="names_div"></div><p id="names_div_text"></p></div><img src="/assets/decline_icon.svg" class="decline_icon"><h4 class="text-center" id="text-header"> </h4></div>';
       
    document.getElementById("whiteboard_decline").innerHTML=markup;
    document.getElementById("text-header").innerHTML=(data.uname.charAt(0).toUpperCase() + data.uname.slice(1)) + ' ' + 'declined the request!';
    
    let backgroundColor = randomColor();
    var names_div = document.querySelector<HTMLElement>('.names_div');
  var textCenteredDivm_p = document.createElement("div");
  textCenteredDivm_p.setAttribute("id","medium_icon_n");
  
  textCenteredDivm_p.style.background = backgroundColor;
 
  var textCenteredDivTextm_p = document.createElement("div")
  textCenteredDivTextm_p.setAttribute("id","thumbnail_text_n");
  
  textCenteredDivTextm_p.innerHTML = botNameShortCut(data.uname);
    textCenteredDivm_p.appendChild(textCenteredDivTextm_p);
    document.getElementById("names_div_text").innerHTML = data.uname;
    names_div.append(textCenteredDivm_p);
   

    var close_icon_w = document.getElementById("close_icon_w");
    if(close_icon_w){
      close_icon_w.onclick= () =>{
        document.getElementById("whiteboard_decline").innerHTML=' ';
        document.querySelector<HTMLElement>(".whiteboard_decline").style.display="none";
      }
    }
   
    return "has declined"
  }
  document.getElementById("request_w").innerHTML=' ';
    document.querySelector<HTMLElement>(".request_w").style.display="none";
  window.open(data.myJson.url, '', 'width=1920, height=1080');
} )

// transparent annotation
const annotation = async () => {

 
  try {
    let response = await fetch('http://localhost:8081/api/v2/'+session_id, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const myJson = await response.json();
    
    // MeetingComponent.socket.emit('annotation-request-status', myJson.url)
    // window.open(myJson.url);
    var iframe = document.createElement('iframe');
    iframe.setAttribute("id","annote_iframe");
   
    iframe.src = myJson.url;
    
    document.body.appendChild(iframe);
   
    var btn = document.createElement('button');
    btn.setAttribute("id","annote_button");
    btn.innerHTML="End";
    document.body.appendChild(btn);
    btn.addEventListener('click', function(){
    
     document.body.removeChild(iframe);
     document.body.removeChild(btn);
    //  document.querySelector<HTMLElement>(".a_b").style.display="none";
    //  iframe.style.display = 'none';
   })
  } catch (error) {  
  }
  
}
this.ss.socket.on('annotation-request-status',function(status){
  if(host && status){
  
    document.querySelector<HTMLElement>(".a_b").style.display="block";
    var transparent_b =document.getElementById("transparent_b");
     
  if(transparent_b){
    transparent_b.onclick = () => {
      annotation();
   
    }}
  }
  else if(!status){
    document.querySelector<HTMLElement>(".a_b").style.display="none";
  }

 
})

 // copylink
//  const url1 = () =>{
//     let url = window.location.href;
  
//      document.getElementById("copy_link").innerHTML=url;
//    }
// url1();
setTime();
//screen-sharing feature code

// Constraints for getDisplayMedia() API
var displayMediaOptions = {
    video: {
      cursor: "always"
    }
  };
  
  
  // start screen share
  this.startCapture = async () => {
    
  
  
    try {
      
      //collecting screen
      const mediaDevices = navigator.mediaDevices as any;
      var shareScreen = await mediaDevices.getDisplayMedia(displayMediaOptions);
      let screen = shareScreen.getVideoTracks()[0];
  
      if(videoStatus){
        (<MediaStream>localVideo.srcObject).getVideoTracks()[0].stop();
        (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0]);
        (<MediaStream>localVideo.srcObject).addTrack(screen);
        //changing the screen
        replaceTrack(screen);
      }else{
        // pVt = localVideo.srcObject.getVideoTracks()[0]
      for(let peers in peerConnections){
        let sender = peerConnections[peers].getSenders().find(function (s){
          if(s.track !== null)
          return s.track.kind === pVt.kind 
        });
    

        if(sender){
          sender.replaceTrack(screen)
        }else{
          if(peers) makeOffer = true;
          await peerConnections[peers].addTrack(screen,localVideo.srcObject)
        }
        
    };  
        
    (<MediaStream>localVideo.srcObject).addTrack(screen);
      
      }
      
    //  disable thumbnail when screen is sharing


    this.ss.socket.emit("video-off-thumbnail",true);
    this.ss.socket.emit("annotation-request-status",true);
    
    (<HTMLInputElement>document.getElementById("v_img")).disabled = true;
      document.querySelector<HTMLElement>(".video_pointer").style.cursor="not-allowed"
      document.querySelector('.grow_v').addEventListener('mouseover', function () {
        document.querySelector<HTMLElement>(".grow_v").style.transform="initial"
      });
      
      //When the stop sharing button shown by the browser is clicked
      shareScreen.getVideoTracks()[0].addEventListener('ended', () => {
        stopCapture();
      });
 
      if ($(window).width() < 575) {
        document.querySelector<HTMLElement>(".remoteVideos video").style.objectFit = "contain";
        document.querySelector<HTMLElement>(".remote_video").style.objectFit = "contain";
        
      }
      ;
      document.querySelector<HTMLElement>(".stop_button").style.display = "block";
      document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'none';
      document.querySelector<HTMLElement>('.localVideo').style.display = 'block';
      document.querySelector<HTMLElement>('.localVideo').style.transform = 'none';
      document.querySelector<HTMLElement>('.screen_share').style.display="none";
      document.querySelector<HTMLElement>('.stop_share').style.display="block";
      // document.querySelector<HTMLElement>('.transparent_div').style.display="block";
      //When the stop sharing button is clicked
      document.getElementById('stopShare').addEventListener('click', function () {
        shareScreen.getVideoTracks()[0].stop()
        shareScreen.getVideoTracks()[0].onended = (function() {
          stopCapture();
        
          
        })();
      });
      document.getElementById('stopShare1').addEventListener('click', function () {
        shareScreen.getVideoTracks()[0].stop()
        shareScreen.getVideoTracks()[0].onended = (function() {
          stopCapture();
        })();
      });
     
    } catch (err) {
      console.error("Error: " + err);
    }
  }
  
  function replaceTrack(track){
  
    for (let peer in peerConnections) {
      var sender = peerConnections[peer].getSenders().find(function (s){
        if(s.track !== null)
        return s.track.kind == (<MediaStream>localVideo.srcObject).getVideoTracks()[0].kind
      });
      sender.replaceTrack(track);
    }
  }
  
  
  
  // stop screen share
  const stopCapture = async () => {
 
  try {

    (<HTMLInputElement>document.getElementById("v_img")).disabled = false;
    document.querySelector<HTMLElement>(".video_pointer").style.cursor = "pointer"
    document.querySelector<HTMLElement>('.grow_v').addEventListener('mouseover', function () {
      document.querySelector<HTMLElement>(".grow_v").style.transform = "scale(1.1)"
    });
    
    if (!videoStatus) {
      // for (let peers in peerConnections) {
      //   let sender = peerConnections[peers].getSenders().find(function (s) {
      //     if (s.track !== null) {
      //       return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind
      //     }
      //   });
      //   peerConnections[peers].removeTrack(sender)
      // };
      (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0])
      // localVideo.srcObject.addTrack(pVt)
      for(let peers in peerConnections){
        let sender = peerConnections[peers].getSenders().find(function (s){
          if(s.track !== null)
          return s.track.kind === pVt.kind 
        });
      
        sender.replaceTrack(pVt)
      
    };

      // replaceTrack(pVt);
      
      this.ss.socket.emit("video-off-thumbnail", false);
      this.ss.socket.emit("annotation-request-status",false);
      document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'block';
      document.querySelector<HTMLElement>('.localVideo').style.display = 'none';

    } else {

      let newVideo = await navigator.mediaDevices.getUserMedia(constraints);
      let video = newVideo.getVideoTracks()[0];
      
      // for(let peers in peerConnections){
      //   let sender = peerConnections[peers].getSenders().find(function (s){
      //     if(s.track !== null){
      //       return s.track.kind == localVideo.srcObject.getVideoTracks()[0].kind
      //     }
      //   });
      //   console.log(peerConnections[peers]);
      //   peerConnections[peers].removeTrack(sender)
      //   peerConnections[peers].addTrack(video,localVideo.srcObject);
        
      // }; 

      (<MediaStream>localVideo.srcObject).getVideoTracks()[0].stop();
      (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0]);
      (<MediaStream>localVideo.srcObject).addTrack(video)
      //changing the screen
      replaceTrack(video);
      // localVideo.srcObject.removeTrack(localVideo.srcObject.getVideoTracks()[0])
      // localVideo.srcObject.addTrack(video)
      
   
    }

    document.querySelector<HTMLElement>(".stop_button").style.display = "none";
    document.querySelector<HTMLElement>('.localVideo').style.transform = 'scaleX(-1)';
    document.querySelector<HTMLElement>('.screen_share').style.display = "block";
    document.querySelector<HTMLElement>('.stop_share').style.display = "none";
    document.querySelector<HTMLElement>('.a_b').style.display = "none";
  } catch (error) {
    console.error("Error: " + error);
  }

  
  }
  
  



var pVt
this.pause = async (ele) : Promise<void> => {
    var wrapperDiv = document.createElement("div");
  
    if ( videoStatus ) {
        var stream = (<MediaStream>localVideo.srcObject).getVideoTracks();
        $("#v_img img").attr("src", "/assets/video_off.svg");
        local_a.setAttribute("src", "/assets/video_off.svg");
      
        localVideo.style.display = 'none';
        document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'flex';
       
        stream[0].enabled = false;
        stream[0].stop();

        pVt = (<MediaStream>localVideo.srcObject).getVideoTracks()[0];
        (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0]);
    
        if(stream[0].enabled === false){
        videoStatus = false;
        this.ss.socket.emit('video-pause-status', false);
        }
      
        return
    } 
    else {
        let newVideo  = await navigator.mediaDevices.getUserMedia(constraints);
        let videoStream = newVideo.getVideoTracks()[0];
        
        $("#v_img img").attr("src", "/assets/video_on.png");
        local_a.setAttribute("src", "/assets/video_on.png");
       
        localVideo.style.display = 'flex';
        document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'none';
       
     
        (<MediaStream>localVideo.srcObject).addTrack(videoStream);
        if( videoStream.enabled ){
        this.ss.socket.emit('video-pause-status', videoStream.enabled)
        
        for(let peers in peerConnections){
            let sender = peerConnections[peers].getSenders().find(function (s){
              if(s.track !== null)
              return s.track.kind === pVt.kind 
            });
           

            if(sender){
              sender.replaceTrack(videoStream)
            }else{
              if(peers) makeOffer = true;
              await peerConnections[peers].addTrack(videoStream,localVideo.srcObject)
            }
            
        };  
        
        }
        
       
        // if (localVideo instanceof HTMLVideoElement) {
        //   !localVideo.srcObject && <MediaStream>localVideo.srcObject = stream;
        // }

        videoStatus = true;
        return
    }
    }

      // copy_link
      // this.copyLink = () => {
      //   document.querySelector<HTMLElement>('.invite_sec').style.display = 'block';
      //   }
   //  Mute & unmute Audio Functionality
 


   this.mute = (ele) : void => {


    let audio = (<MediaStream>localVideo.srcObject)
    let stream = audio.getAudioTracks()

    if (stream[0].enabled === true) {
     
      
        $("#a_img img").attr("src", "/assets/audio_off.svg");
        local_v.setAttribute("src","/assets/audio_off.svg")
        // ele.src = "/icons/audio_off.svg";
        stream[0].enabled = false
        if(stream[0].enabled === false)
        this.ss.socket.emit('audio-mute-status', stream[0].enabled)
        return
    } else {
      
        $("#a_img img").attr("src", "/assets/audio_on.png");
        local_v.setAttribute("src","/assets/audio_on.png")
        // ele.src = "/icons/audio_on.png";
        stream[0].enabled = true
        if(stream[0].enabled === true)
        this.ss.socket.emit('audio-mute-status', stream[0].enabled)
        return
    }
    }

//  Hangup call  functionality
this.hangup = () => {
  updateBrowserSessionOnDisconnect();
  MeetingComponent.socket.emit('hangup-remote-call',true);

  if(host){
    MeetingComponent.destroyRoomSession(session_id).then( res => {
    
      if(res){
        
        this.ss.socket.close()
    
        let tracks = (<MediaStream>localVideo.srcObject).getTracks();
        tracks.forEach(track => track.stop());
        localVideo.srcObject = null;
        
        window.close();
        document.querySelector<HTMLElement>(".full_video_page").style.display="none";
        document.querySelector<HTMLElement>(".menu_div").style.display="none";
        document.querySelector<HTMLElement>(".modal-backdrop").style.display="none";
        var x1 = document.createElement("IMG");
        x1.setAttribute("src", "/assets/brand_logo.svg");
        x1.setAttribute("alt", "imagee");
        left_call_text.append(x1)
        document.querySelector<HTMLElement>(".text_left").innerHTML = "Your meeting has ended";
        
      }
      
    })
   
    
  }else{
    
    this.ss.socket.close()
  
    let tracks = (<MediaStream>localVideo.srcObject).getTracks();
    tracks.forEach(track => track.stop());
    localVideo.srcObject = null;
    
    window.close();
    document.querySelector<HTMLElement>(".full_video_page").style.display="none";
    document.querySelector<HTMLElement>(".menu_div").style.display="none";
    document.querySelector<HTMLElement>(".modal-backdrop").style.display="none";
    var x1 = document.createElement("IMG");
    x1.setAttribute("src", "/assets/brand_logo.svg");
    x1.setAttribute("alt", "imagee");
    left_call_text.append(x1)
    document.querySelector<HTMLElement>(".text_left").innerHTML = "Your meeting has ended";
   
  }
  
 
}

this.ss.socket.on('hangup-remote-call', (status: any) => {
  updateBrowserSessionOnDisconnect();
  // console.log('hangup',status);
  
  if(status){

    if (host){
      MeetingComponent.destroyRoomSession(session_id).then( res => {    
        if(res){
          this.ss.socket.emit('hangup-remote-call',true)
          this.ss.socket.close()
      
          let tracks = (<MediaStream>localVideo.srcObject).getTracks();
          tracks.forEach(track => track.stop());
          localVideo.srcObject = null;
          
          window.close();
          document.querySelector<HTMLElement>(".full_video_page").style.display="none";
          document.querySelector<HTMLElement>(".menu_div").style.display="none";
          var x1 = document.createElement("IMG");
          x1.setAttribute("src", "/assets/brand_logo.svg");
          x1.setAttribute("alt", "imagee");
          left_call_text.append(x1)
          document.querySelector<HTMLElement>(".text_left").innerHTML = "Your meeting has ended";
          
        }else{
          this.ss.socket.emit('hangup-remote-call',true)
          this.ss.socket.close()
      
          let tracks = (<MediaStream>localVideo.srcObject).getTracks();
          tracks.forEach(track => track.stop());
          localVideo.srcObject = null;
          
          window.close();
          document.querySelector<HTMLElement>(".full_video_page").style.display="none";
          document.querySelector<HTMLElement>(".menu_div").style.display="none";
          var x1 = document.createElement("IMG");
          x1.setAttribute("src", "/assets/brand_logo.svg");
          x1.setAttribute("alt", "imagee");
          left_call_text.append(x1)
          document.querySelector<HTMLElement>(".text_left").innerHTML = "Your meeting has ended";
        }
        
      })
    }else{
      this.ss.socket.emit('hangup-remote-call',true)
          this.ss.socket.close()
      
          let tracks = (<MediaStream>localVideo.srcObject).getTracks();
          tracks.forEach(track => track.stop());
          localVideo.srcObject = null;
          
          window.close();
          document.querySelector<HTMLElement>(".full_video_page").style.display="none";
          document.querySelector<HTMLElement>(".menu_div").style.display="none";
          var x1 = document.createElement("IMG");
          x1.setAttribute("src", "/assets/brand_logo.svg");
          x1.setAttribute("alt", "imagee");
          left_call_text.append(x1)
          document.querySelector<HTMLElement>(".text_left").innerHTML = "Your meeting has ended";
    }


    
  }

})


    // invite section
// document.querySelector('.right-copy-btn').addEventListener('click', function () {
   
    
//     var dummy = document.createElement('input'),
//     url = window.location.href;
//     document.body.appendChild(dummy);
//     dummy.value = url;
//     dummy.select();
//     document.execCommand('copy');
//     document.body.removeChild(dummy);
//     // alert("Link copied successfully");
//     document.querySelector<HTMLElement>('.add-temp').style.display = 'block';
  
    
//   })
  //for model from audio control
  function audioSet() {

    var image = (<HTMLImageElement>document.getElementById('myImage1'));
    if (image.src.match("audio_off")) {
      image.src = "/assets/audio_on.png";
      $("#local_a").attr("src", "/assets/audio_on.png");
    
      audio = true;
    } 
    else {
      image.src = "/assets/audio_off.svg";
      $("#local_a").attr("src", "/assets/audio_off.svg");
      audio = false;
    }  
  }
  var e2 = document.getElementById('myImage1');
 
  
if(e2){
  e2.addEventListener('click', audioSet);
}
  var el = document.getElementById('myImage2');
 
  
if(el){
  el.addEventListener('click', videoSet);
}
  //for model form video control
   function videoSet() {
  
      var image = (<HTMLImageElement>document.getElementById('myImage2'));
      if (image.src.match("video_off")) {
        image.src = "/assets/video_on.png";
        local_a.setAttribute("src", "/assets/video_on.png");
        video = true;
        videoStatus = true;
      
      }
      else {
       
        image.src = "/assets/video_off.svg";
        local_a.setAttribute("src", "/assets/video_off.svg");
        video = false;
        videoStatus = false;
      
      }
    }
// jquery css
// $(".invite_close").click(function() { 
//     $(".invite_sec").css("display","none");
//   });

//   $(".right-copy-btn").click(function() { 
//     $(".invite_sec").delay(3200).fadeOut(600);
//     $(".add-temp").delay(3200).fadeOut(600);
// });
// this.displayFullDescription =()=> {
//   console.log("native done")
// }
const local_video_play = async () =>{
 
 
    if ( videoStatus ) {
        var stream = (<MediaStream>localVideo.srcObject).getVideoTracks();
        $("#v_img img").attr("src", "/assets/video_off.svg");
        local_a.setAttribute("src", "/assets/video_off.svg");
        localVideo.style.display = 'none';
        document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'flex';
      
        stream[0].enabled = false;
        stream[0].stop();
        pVt = (<MediaStream>localVideo.srcObject).getVideoTracks()[0];
        (<MediaStream>localVideo.srcObject).removeTrack((<MediaStream>localVideo.srcObject).getVideoTracks()[0]);
        if(stream[0].enabled === false){
        videoStatus = false;
        this.ss.socket.emit('video-pause-status', false);
        }
      
        return
    } 
    else {
        let newVideo  = await navigator.mediaDevices.getUserMedia(constraints);
        let videoStream = newVideo.getVideoTracks()[0];
        
        $("#v_img img").attr("src", "/assets/video_on.png");
        local_a.setAttribute("src", "/assets/video_on.png");
        
        localVideo.style.display = 'flex';
        document.querySelector<HTMLElement>('.localVideoTemp').style.display = 'none';
       
        (<MediaStream>localVideo.srcObject).addTrack(videoStream);
        if( videoStream.enabled ){
        this.ss.socket.emit('video-pause-status', videoStream.enabled)
        
        for(let peers in peerConnections){
            let sender = peerConnections[peers].getSenders().find(function (s){
              if(s.track !== null)
              return s.track.kind === pVt.kind 
            });
           

            if(sender){
              sender.replaceTrack(videoStream)
            }else{
              if(peers) makeOffer = true;
              await peerConnections[peers].addTrack(videoStream,localVideo.srcObject)
            }
            
        };  
        
        }
     
        videoStatus = true;
        return
    }
}
const local_audio_play = () =>{

  let audio = (<MediaStream>localVideo.srcObject)
  let stream = audio.getAudioTracks()

  if (stream[0].enabled === true) {
    
      $("#audio_img img").attr("src", "/assets/audio_off.svg");
      local_v.setAttribute("src","/assets/audio_off.svg")
      // ele.src = "/icons/audio_off.svg";
      stream[0].enabled = false
      if(stream[0].enabled === false)
      this.ss.socket.emit('audio-mute-status', stream[0].enabled)
      return
  } else {
      $("#audio_img img").attr("src", "/assets/audio_on.png");
      local_v.setAttribute("src","/assets/audio_on.png")
      // ele.src = "/icons/audio_on.png";
      stream[0].enabled = true
      if(stream[0].enabled === true)
      this.ss.socket.emit('audio-mute-status', stream[0].enabled)
      return
  }
}

const leave_call = () => {
  this.ss.socket.close();
  window.close();
}

// confirm popup
(function () {

// var element;
  function ConfirmBox(element, params) {
 
    this.element = element;
    this.params = params || {};
    this.params.ok = params.ok || function () { };
    this.params.cancel = params.cancel || function () { };
    this.init();
  
  }

  ConfirmBox.prototype = {
    
    init: function () {
      this.instance = null;
      this.create();
      this.layout();
      this.actions();
    },
    create: function () {
    
      if (document.querySelector("#confirm-wrapper") === null) {
        var wrapper = document.createElement("div");
        wrapper.id = "confirm-wrapper";
        var html = "<div id='confirm-box'><h2 id='confirm-header'></h2>";
        html += "<div id='confirm-buttons'><button id='confirm-ok'>Ok</button><button type='button' id='confirm-cancel'>Cancel</button></div>";
        html += "</div>";

        wrapper.innerHTML = html;
        document.body.appendChild(wrapper);
      }
   this.instance = document.querySelector("#confirm-wrapper");
    },
    layout: function () {
      var wrapper = this.instance;
   
      var winHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;

      wrapper.style.height = winHeight + "px";
    
    },
    show: function () {
    
      var wrapper = this.instance;
      wrapper.style.display = "block";
      wrapper.style.opacity = 1;
    },
    hide: function () {
     
      var wrapper = this.instance;
      wrapper.style.opacity = 0;
      wrapper.style.display = "none";
    },
    actions: function () {
      var self = this;
      // self.element.addEventListener("click", function () {
      
        self.instance.querySelector("#confirm-header").innerHTML = self.element.dataset.question;
        self.show(self.instance);
      // }, false);

      var e3 = document.getElementById('confirm-ok');
    
    if(e3){
      e3.onclick = () => {
        self.hide(self.instance);
        window.close();
        leave_call();
      
        document.getElementById("call_endd").innerHTML = "Your call is ended";
        document.querySelector<HTMLElement>(".join_form").style.display = "none";
      }
    }


      self.instance.querySelector("#confirm-cancel").
        addEventListener("click", function () {
          self.hide(self.instance);
        }, false);
    }
  };
  
  var confirm = document.querySelector( "#confirm" );
 if(form){
  confirm.addEventListener( "click", function() {
    
    var confBox = new ConfirmBox( confirm, {
      	ok: function() {
            close();
         
      	},
        
      });
    
  })
 }

})();

     // thanks meassage when click on back button
     this.back_end = () => {
      window.close();
      this.ss.socket.close();
      document.querySelector<HTMLElement>(".full_video_page").style.display="none";
      document.querySelector<HTMLElement>(".menu_div1").style.display="none";
      document.querySelector<HTMLElement>(".modal-backdrop").style.display="none";
      document.getElementById("thanks").innerHTML = "Thanks for visiting us";
    
       
      } 
// hover effects for icons
$(".sharing").hover(function () {
  $(".sharing img").attr("src", "/assets/share_img.svg");
});
$(".sharing").mouseleave(function () {
  $(".sharing img").attr("src", "/assets/share_off.svg");
});
$(".stop_share").hover(function () {
  $(".stop_share img").attr("src", "/assets/share_img.svg");
});
$(".stop_share").mouseleave(function () {
  $(".stop_share img").attr("src", "/assets/share_off.svg");
});
$(".copying").hover(function () {
  $(".copying img").attr("src", "/assets/copy_img.svg");
});
$(".copying").mouseleave(function () {
  $(".copying img").attr("src", "/assets/copy_off.svg");
});
$(".co_browse").hover(function () {
  $(".co_browse img").attr("src", "/assets/cobrowse_img.svg");
});
$(".co_browse").mouseleave(function () {
  $(".co_browse img").attr("src", "/assets/cobrowse_img_off.svg");
});
$(".anno").hover(function () {
  $(".anno img").attr("src", "/assets/anno_img.svg");
});
$(".anno").mouseleave(function () {
  $(".anno img").attr("src", "/assets/anno_off.svg");
});
function toggleFullscreen() {
  // elem = elem || document.documentElement;
  const docElmWithBrowsersFullScreenFunctions = document.documentElement as HTMLElement & {
    mozRequestFullScreen(): Promise<void>;
    webkitRequestFullscreen(): Promise<void>;
    msRequestFullscreen(): Promise<void>;
  };
  const docWithBrowsersExitFunctions = document as Document & {
    mozCancelFullScreen(): Promise<void>;
    webkitExitFullscreen(): Promise<void>;
    msExitFullscreen(): Promise<void>;
  };
  if (!document.fullscreenElement) {
    if (docElmWithBrowsersFullScreenFunctions.requestFullscreen) {
      docElmWithBrowsersFullScreenFunctions.requestFullscreen();
    } else if (docElmWithBrowsersFullScreenFunctions.msRequestFullscreen) {
      docElmWithBrowsersFullScreenFunctions.msRequestFullscreen();
    } else if (docElmWithBrowsersFullScreenFunctions.mozRequestFullScreen) {
      docElmWithBrowsersFullScreenFunctions.mozRequestFullScreen();
    } else if (docElmWithBrowsersFullScreenFunctions.webkitRequestFullscreen) {
      docElmWithBrowsersFullScreenFunctions.webkitRequestFullscreen();
    }
    document.querySelector<HTMLElement>(".full_screen_text").innerHTML = "Exit Fullscreen";
    (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/exitscreen.svg"
    document.querySelector<HTMLElement>('.full_screen').addEventListener('mouseover', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/exit_hvr.svg"
    });
    document.querySelector<HTMLElement>('.full_screen').addEventListener('mouseout', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/exitscreen.svg"
    });
    document.querySelector<HTMLElement>(".dragX").style.top = "auto";
    document.querySelector<HTMLElement>(".dragX").style.bottom = "50px";
    document.querySelector<HTMLElement>(".dragX").style.left = "50px";
    document.getElementById("fixed_menu_div1").style.display = "none";

    document.getElementById("exampleImage").addEventListener("mousemove", findScreenCoords);
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.position = "absolute";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.width = "100%";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.zIndex = "9999";
    if ($(window).width() < 575) { 
        $(".dragX1").css("left","30px");
        $(".dragX1").css("top","auto");
        $(".dragX1").css("bottom","18%");
        // $(".dragX1").css("transform","translateX(-50%)");
    }
    function checkPeers() {
      for (let i in peerConnections) {
        return i
      }
    }
    let peer = checkPeers()
    if (!peer) {
    }
    else {
      document.querySelector<HTMLElement>(".videos_display").style.height = "100vh";
    }

  } else {
    if (docWithBrowsersExitFunctions.exitFullscreen) {
      docWithBrowsersExitFunctions.exitFullscreen();
    } else if (docWithBrowsersExitFunctions.msExitFullscreen) {
      docWithBrowsersExitFunctions.msExitFullscreen();
    } else if (docWithBrowsersExitFunctions.mozCancelFullScreen) {
      docWithBrowsersExitFunctions.mozCancelFullScreen();
    } else if (docWithBrowsersExitFunctions.webkitExitFullscreen) {
      docWithBrowsersExitFunctions.webkitExitFullscreen();
    }

    document.getElementById("exampleImage").removeEventListener("mousemove", findScreenCoords);
    
    $(".fixed_menu_div1").stop(true, true).fadeOut();
    $(".fixed_menu_div1").stop(true, true).fadeIn();
    document.getElementById("fixed_menu_div1").style.display = "block";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.height = "10vh";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.position = "initial";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.zIndex = "auto";
    document.querySelector<HTMLElement>(".dragX").style.top = "auto";
    document.querySelector<HTMLElement>(".dragX").style.bottom = "50px";
    document.querySelector<HTMLElement>(".dragX").style.left = "50px";

    // ribbon
    function checkPeers() {
      for (let i in peerConnections) {
        return i
      }
    }
    let peer = checkPeers()
    if (!peer) {
      document.querySelector<HTMLElement>(".remoteVideos").style.height = "auto";
      document.querySelector<HTMLElement>(".fixed_menu_div1").style.zIndex = "-1";
    }
    else {
      document.querySelector<HTMLElement>(".videos_display").style.height = "90vh";
    }
    document.querySelector<HTMLElement>(".full_screen_text").innerHTML = "Fullscreen";
    (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/fullscreen.svg"
    document.querySelector('.full_screen').addEventListener('mouseover', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/full_hvr.svg"
    });

    document.querySelector('.full_screen').addEventListener('mouseout', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/fullscreen.svg"
    });

  }
}
document.querySelector('.full_screen').addEventListener('click', function () {
  toggleFullscreen();
})


document.getElementById("exampleImage").addEventListener('dblclick',  function (event) {
  
  toggleFullscreen();
  document.querySelector<HTMLElement>(".dragX").style.top = "auto";
 
});

document.querySelector('.full_screen_head').addEventListener('mouseover', function () {
  (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/full_hvr.svg"
});
document.querySelector('.full_screen_head').addEventListener('mouseout', function () {
  (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/fullscreen.svg"
});

// escape controls
document.addEventListener("fullscreenchange", function (event) {
  if (!document.fullscreenElement) {
    // remove your class here, clean up after full screen
    document.querySelector(".full_screen_text").innerHTML = "Fullscreen";
    (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/fullscreen.svg"
    document.querySelector('.full_screen').addEventListener('mouseover', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/full_hvr.svg"
    });

    document.querySelector('.full_screen').addEventListener('mouseout', function () {
      (<HTMLImageElement>document.getElementById("full_screen_icon")).src = "/assets/fullscreen.svg"
    });
    document.getElementById("fixed_menu_div1").style.display = "block";
    document.getElementById("exampleImage").removeEventListener("mousemove", findScreenCoords);
   
    $(".fixed_menu_div1").stop(true, true).fadeOut();
    $(".fixed_menu_div1").stop(true, true).fadeIn();
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.height = "10vh";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.position = "initial";
    document.querySelector<HTMLElement>(".fixed_menu_div1").style.zIndex = "auto";
    document.querySelector<HTMLElement>(".dragX").style.top = "auto";
    document.querySelector<HTMLElement>(".dragX").style.bottom = "50px";
    document.querySelector<HTMLElement>(".dragX").style.left = "50px";
    if ($(window).width() < 575) { 
      $(".dragX1").css("left","15px");
      $(".dragX1").css("top","auto");
      $(".dragX1").css("bottom","18%");
      // $(".dragX1").css("transform","translateX(-50%)");
  }
  }
}, false);
// ribbon
function findScreenCoords(mouseEvent) {

  var xpos;
  var ypos;
  if (mouseEvent) {
    xpos = mouseEvent.screenX;
    ypos = mouseEvent.screenY;
  }
  else {
    //IE
    // xpos = window.event.screenX;
    // ypos = window.event.screenY;
  }
  document.getElementById("fixed_menu_div1").style.display = "block"
  document.querySelector<HTMLElement>(".fixed_menu_div1").style.height = "auto";

  // $( "#fixed_menu_div1" ).hover( function() {
  //   $( ".fixed_menu_div1" ).stop( true, true ).fadeOut();
  //   $( ".fixed_menu_div1" ).stop( true, true ).fadeIn();
  //   });
  $("#fixed_menu_div1").delay(8000).fadeOut(3000);
}

// name edit
document.querySelector('.box').addEventListener('mouseover', function () {
  document.querySelector(".edit").innerHTML = "edit"
  document.querySelector<HTMLElement>(".edit").style.backgroundColor = "#557a11"
  // document.querySelector(".edit").style.display="block"
  $('.edit').show();
});
document.querySelector('.box').addEventListener('mouseout', function () {
  // document.querySelector(".edit").style.display="none"
  $('.edit').hide();
});
$('.edit').click(function () {
  $(this).hide();

  $('.box').addClass('editable');
  $('.text').attr('contenteditable', 'true');
  $('.save').show();
});
this.save = () : void => {
 
  
  $(this).hide();
  $('.box').removeClass('editable');
  $('.text').removeAttr('contenteditable');

  var regex = /^[a-zA-Z ]{2,30}$/;

  //Validate TextBox value against the Regex.
 
  var isValid = regex.test(uname);
  if (isValid) {
    // alert("ok");
  } else {
    // alert("not ok");
  }
  uname = document.querySelector(".localVideoName").innerHTML;
  
  document.getElementById("thumbnail_text").innerHTML = botNameShortCut(uname)
 
  this.ss.socket.emit('name-modification', uname)
 
  
  $('.edit').show();
  $('.save').hide();
}
// $('.save').click(function () {

// });
var input = document.getElementById("name1");
input.addEventListener("keyup", function(event) {

  if (event.keyCode === 13) {
   event.preventDefault();
   document.getElementById("save").click();
  }
});
// var clientWidth1 = document.querySelector('.box');
// clientWidth1.style.fontSize = 22 + "px"; 
// clientWidth1.style.width = 'auto'; 
// var width = (clientWidth1.clientWidth + 1) + "px";
// console.log(clientWidth1.clientWidth);

// console.log(width);



// time and date
var date = new Date();

const elementDate = document.getElementById("printDate");
const elementDay = document.getElementById("printDay");
const elementTime = document.getElementById("output");
const listOfDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

function printDate() {
  var day = date.getDate();
  var month = date.getMonth();
  var year = date.getFullYear();

  elementDate.innerHTML = day + ' ';
}

function printDay() {
  date = new Date();
  var numberOfDay = date.getDay();
  var day = listOfDays[numberOfDay];
  elementDay.innerHTML = day + ',' + ' ';
}
function printMonth() {
  var now = new Date();
  var thisMonth = months[now.getMonth()];

  if (elementTime.textContent !== undefined) {
    elementTime.textContent = thisMonth;
  }
  else {
    elementTime.innerText = thisMonth;
  }
}


setInterval(function () {

  printDate();
  printDay();
  printMonth();
}, 1000);
var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var newTime;
function setTime() {
 
  let time = 0;
  if (peerConnections) {
    const interval = setInterval(() => {
      time++;
      newTime = formatirajVrijeme(time);
      document.querySelector("span").innerText = newTime;
    }, 1000);
   
    
  }
}


// console.log(new Date().getTime());

function formatirajVrijeme(sec) {
  let h, m, s;
  h = Math.floor(sec / 3600);
  sec = sec - h * 3600;
  m = Math.floor(sec / 60);
  sec = sec - m * 60;
  s = sec;
  let done = "";
  done += h + ":";
  if (m < 10) {
    done += "0";
  }
  done += m + ":";
  if (s < 10) {
    done += "0";
  }
  done += s;
  return done;
}

}
else{
  document.querySelector("#body_text").innerHTML="<p>Something went wrong! &#128532;</p><p>The meeting link you requested is invalid or expired.</p>";
  document.querySelector<HTMLElement>("#body_text").style.position="absolute";
  document.querySelector<HTMLElement>("#body_text").style.top="50%";
  document.querySelector<HTMLElement>("#body_text").style.textAlign="center";
  document.querySelector<HTMLElement>("#body_text").style.left="50%";
  document.querySelector<HTMLElement>("#body_text").style.color="#fff";
  document.querySelector<HTMLElement>("#body_text").style.fontSize="24px";
  document.querySelector<HTMLElement>("#body_text").style.transform="translate(-50%,-50%)";
 
 }
}
)
}
else{
  document.querySelector("#body_text").innerHTML="<p>Something went wrong! &#128532;</p><p>The meeting link you requested is invalid or expired.</p>";
  document.querySelector<HTMLElement>("#body_text").style.position="absolute";
  document.querySelector<HTMLElement>("#body_text").style.top="50%";
  document.querySelector<HTMLElement>("#body_text").style.textAlign="center";
  document.querySelector<HTMLElement>("#body_text").style.left="50%";
  document.querySelector<HTMLElement>("#body_text").style.color="#fff";
  document.querySelector<HTMLElement>("#body_text").style.fontSize="24px";
  document.querySelector<HTMLElement>("#body_text").style.transform="translate(-50%,-50%)";
}

  }
  
}

