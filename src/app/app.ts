import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  title = 'Angular Todo App';
  newTask = '';
  tasks: { text: string; done: boolean }[] = [];

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({ text: this.newTask.trim(), done: false });
      this.newTask = '';
    }
  }

  toggleTask(task: { text: string; done: boolean }) {
    task.done = !task.done;
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
