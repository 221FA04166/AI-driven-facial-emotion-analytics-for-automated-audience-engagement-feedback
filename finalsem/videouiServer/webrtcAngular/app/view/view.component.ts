import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css']
})
export class ViewComponent implements OnInit {

  constructor(private router: Router) { }

  async userAction() {
   
      //remote credential
    const response = await fetch('http://localhost:3034/api/v2/webrtc/call/607696deacb4033aa46acde1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + 'ee9d121b-38ed-475b-99d6-38d5d4add0de',  //remote credential
        // 'Authorization': 'Bearer ' + '3c7e6d77-07f9-480e-8bf1-d61f222008bf'
      },
      body: JSON.stringify({
        profileId: Math.random().toString(36).substr(2, 9)
      })
    });
    const myJson = await response.json();

    // this.router.navigateByUrl("meeting/:id",myJson.url)
    window.open(myJson.video_call_url);
  }
  getHost() {
    var name = (<HTMLInputElement>document.getElementById('name')).value;
    window.localStorage.setItem('name', name);

  }
  ngOnInit(): void {
    let inputElt = <HTMLInputElement>document.getElementById('name');
    let btn = <HTMLInputElement>document.getElementById('create-room');

    inputElt.addEventListener("input", function () {
      btn.disabled = (inputElt.value === '');
    })
    var input = document.getElementById("name");
    input.addEventListener("keyup", function (event) {
      if (event.keyCode === 13) {
        event.preventDefault();
        document.getElementById("create-room").click();
      }
    });
  }

}
