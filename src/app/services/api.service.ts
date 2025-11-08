import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 1. IMPORT THE ENVIRONMENT FILE
import { environment } from 'src/environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // 2. USE THE environment.apiUrl VARIABLE
  private apiEndpoint = environment.apiUrl; 

  constructor(private http: HttpClient) { 
    console.log('API Service initialized. Base URL:', this.apiEndpoint);
  }

  /**
   * Example: Fetches a list of tasks from the Laravel backend.
   * This is what will hit http://localhost:8082/api/tasks
   */
  getTasks(): Observable<any> {
    const url = `${this.apiEndpoint}/tasks`;
    // The HTTP Client automatically prepends the URL defined above.
    return this.http.get(url); 
  }

  /**
   * Example: Creates a new task.
   */
  createTask(data: any): Observable<any> {
    const url = `${this.apiEndpoint}/tasks`;
    return this.http.post(url, data);
  }
}