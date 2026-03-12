import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './work.html',
  styleUrls: ['./work.css']
})
export class Work {}

