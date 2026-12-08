import { Component,inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Model/conferencia';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, FormsModule, NgClass, UpperCasePipe, Conferencedetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTerm = '';
  service = inject(Confservice);
  conferences: Conference[] = this.service.listConfs;
 today = new Date();

  get visibleConferences(): Conference[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.conferences.filter((conference) =>
      conference.date > this.today &&
      conference.title.toLowerCase().includes(search)
    );
  }

  getRemainingPlaces(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  inscribe(conference: Conference): void {
    if (this.getRemainingPlaces(conference) > 0) {
      conference.nbParticipants++;
    }
  }

  selectedConf!:Conference;
  recupere(c: Conference){
    this.selectedConf=c;
  }
}