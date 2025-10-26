import { CandidateService } from './../services/candidate.service';
import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Candidate } from '../models/candidate.model';

@Component({
  standalone: true,
  selector: 'app-add-candidate-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './add-candidate-form.component.html',
  styleUrl: './add-candidate-form.component.css'
})
export class AddCandidateFormComponent {
  @Output() submitted = new EventEmitter<void>();
  form: FormGroup;
  file?: File;
  errorMsg = signal('');

  constructor(
    private fb: FormBuilder,
    private candidateService: CandidateService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required]
    })
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if(input.files && input.files.length > 0){
      this.file = input.files[0];
    }
  }

  addToLocalStorage(candidate: Candidate) {
    try {
      if(candidate) {
        const candidates = JSON.parse(localStorage.getItem('candidates') || "[]");
        let nextId = JSON.parse(localStorage.getItem('nextId') || '0');
        candidate.id = nextId;
        candidates.push(candidate);
        localStorage.setItem('candidates', JSON.stringify(candidates));
        nextId = nextId + 1;
        localStorage.setItem('nextId', JSON.stringify(nextId));
      }
    } catch(e) {
      console.error('error adding candidate');
    }
  }

  onSubmit() {
     if (this.form.invalid || !this.file) return;
     const name = this.form.value.name.trim();
     const surname = this.form.value.surname.trim();
     
     if (name == '' || surname == ''){
       this.errorMsg.set('Must have Name and Surname');
      } else {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('surname', surname);
        formData.append('file', this.file, this.file.name);
        
        this.candidateService.uploadCandidate(formData).subscribe({
          next: (res) => {
            this.addToLocalStorage(res);
            this.form.reset();
            this.file = undefined;
            this.submitted.emit();
            this.errorMsg.set('');
          },
          error: (err) => {
            this.errorMsg.set(err.error.message);
          }
        })
      }
    }
}
