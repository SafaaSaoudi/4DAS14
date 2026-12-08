import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { FriendsList } from './Components/friends-list/friends-list';
import { Notifications } from './Components/notifications/notifications';
import { UserProfile } from './Components/user-profile/user-profile';
import { ErrorPage } from './Components/error-page/error-page';

export const routes: Routes = [

    {path:'', redirectTo:'conflist', pathMatch:'full'},
    {path:'conflist', component:ConferenceList},
    {path:'friends', component:FriendsList},
    {path:'notif', component:Notifications},
    {path:'profile', component:UserProfile},
    {path:'**', component:ErrorPage}
];
