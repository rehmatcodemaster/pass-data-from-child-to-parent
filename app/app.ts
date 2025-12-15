import { Component } from '@angular/core';
import { User } from './user/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [User],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App{
   users: string[] = [];
  handleUsers(users:string[]) {
    console.log('Users from child:', users);
    this.users = users;
  }
}
