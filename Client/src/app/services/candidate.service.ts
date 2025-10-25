import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Candidate } from '../models/candidate.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {
  private apiUrl = 'http://localhost:3000/candidates';

  constructor(private http: HttpClient) { }

  uploadCandidate(data: FormData): Observable<Candidate>{
    return this.http.post<Candidate>(this.apiUrl, data);
  }
}
