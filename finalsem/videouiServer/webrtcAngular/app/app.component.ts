import { Component } from '@angular/core';
import { SocketioService } from './socketio.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [SocketioService]
})
export class AppComponent {
  title = 'webrtcAngular';
  constructor(private ss: SocketioService) {}
}
