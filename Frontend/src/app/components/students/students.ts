import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html'
})
export class Students {

  students: any[] = [];

  newStudent = {
    name: '',
    class: '',
    section: ''
  };

  editStudent: any = null; // 👈 holds student being edited

  constructor(
    private service: StudentService,
    private cdr: ChangeDetectorRef
  ) {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getStudents().subscribe(data => {
      this.students = data;
      this.cdr.detectChanges();
    });
  }

  addStudent() {
    this.service.addStudent(this.newStudent).subscribe(() => {
      this.newStudent = { name: '', class: '', section: '' };
      this.loadStudents();
    });
  }

  // ---------- UPDATE FLOW ----------

  startEdit(student: any) {
    // create a copy so table doesn’t change instantly
    this.editStudent = { ...student };
  }

  cancelEdit() {
    this.editStudent = null;
  }

  updateStudent() {
    this.service.updateStudent(this.editStudent).subscribe(() => {
      this.editStudent = null;
      this.loadStudents();
    });
  }

  // ---------- DELETE ----------

  deleteStudent(id: number) {
    this.service.deleteStudent(id).subscribe(() => {
      this.loadStudents();
    });
  }
}
