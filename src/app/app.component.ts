import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  users: any[] = [];
  selectedUser: any = null;

  constructor(private userService: UserService) {
    this.users = this.userService.getAllUsers();
    console.log('Users loaded:', this.users);
  }

  selectUser(userId: number) {
    console.log('Selecting user with ID:', userId);
    this.selectedUser = this.userService.getUserById(userId);
    console.log('Selected user:', this.selectedUser);
  }
}