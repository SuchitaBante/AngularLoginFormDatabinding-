import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  username: string = '';
  password: string = '';
  isLoggedIn: boolean = false;
  showPassword: boolean = false;
  errorMessage: string = '';

  ngOnInit() {
    const user = localStorage.getItem('user');
    if (user) {
      this.username = user;
      this.isLoggedIn = true;
    }
  }

  login() {
    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = "All fields are required";
    } 
    else if (this.password.length < 4) {
      this.errorMessage = "Password should be at least 4 characters";
    } 
    else if (this.username === 'admin' && this.password === '1234') {
      this.isLoggedIn = true;
      localStorage.setItem('user', this.username);
    } 
    else {
      this.errorMessage = "Invalid username or password";
      this.isLoggedIn = false;
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
    localStorage.removeItem('user');
  }

}