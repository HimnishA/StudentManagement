import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private studentApi = 'http://localhost:5259/api/Students';
  private authApi = 'http://localhost:5259/api/Auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.authApi}/login`, { email, password });
  }

  register(email: string, password: string) 
  {
    return this.http.post(
      `${this.authApi}/register`,
      { email, password },
      { responseType: 'text' }   // ⭐ THIS IS THE FIX
    );
  }


  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }

  getStudents(): Observable<any[]> {
    return this.http.get<any[]>(this.studentApi, this.getHeaders());
  }

  addStudent(student: any) {
    return this.http.post(this.studentApi, student, this.getHeaders());
  }

  updateStudent(student: any) {
    return this.http.put(
      `${this.studentApi}/${student.id}`,
      student,
      this.getHeaders()
    );
  }

  deleteStudent(id: number) {
    return this.http.delete(
      `${this.studentApi}/${id}`,
      this.getHeaders()
    );
  }
}
