  import { Injectable } from '@angular/core';

  @Injectable({
    providedIn: 'root'
  })

  export class UserService {
    private users = [
      { id: 1, username: 'daviti', email: 'daviti@gmail.com', status: 'Confirmed' },
      { id: 2, username: 'ana', email: 'ana@gmail.com', status: 'Blocked'},
      { id: 3, username: 'gio', email: 'gio@gmail.com', status: 'Confirmed'},
      { id: 4, username: 'elene', email: 'elene@gmail.com', status: 'Blocked'},
      { id: 5, username: 'oto', email: 'oto@gmail.com', status: 'Confirmed'}
    ];

    getAllUsers() {
      return this.users;
    }

    getUserById(id: number) {
      return this.users.find(user => user.id === id);
    }
  }