import { Component, OnInit } from '@angular/core';
import { Candidate } from '../models/candidate.model';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-candidates-table',
  imports: [MatTableModule, MatButtonModule],
  templateUrl: './candidates-table.component.html',
  styleUrl: './candidates-table.component.css'
})
export class CandidatesTableComponent implements OnInit{
  displayedColumns = ['name', 'surname', 'seniority', 'years', 'availability', 'delete'];
  candidates: Candidate[] = [];

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates(){
    const storedCandidates = localStorage.getItem('candidates');
    this.candidates = storedCandidates ? JSON.parse(storedCandidates) : [];
  }

  clearAll(){
    localStorage.removeItem('candidates');
    localStorage.removeItem('nextId');
    this.candidates = [];
  }

  deleteOne(candidate: Candidate) {
    this.candidates = this.candidates.filter(cand => cand.id != candidate.id);
    localStorage.setItem('candidates', JSON.stringify(this.candidates));
  }
}
