import { Component, input } from '@angular/core';
import { Conference } from '../../Model/conferencia';

@Component({
  selector: 'app-conferencedetails',
  imports: [],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css',
})
export class Conferencedetails {
  
  receivedConf= input.required<Conference>();
}
