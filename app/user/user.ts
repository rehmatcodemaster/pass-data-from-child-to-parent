import { Component, EventEmitter, Output, OnInit } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class User implements OnInit {

  @Output() getUsers = new EventEmitter<string[]>();

  users = ['Alice', 'Bob', 'Charlie', 'Diana'];

  ngOnInit() {
    this.getUsers.emit(this.users);
  }
}
