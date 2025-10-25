import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddCandidateFormComponent } from "./add-candidate-form/add-candidate-form.component";
import { CandidatesTableComponent } from "./candidates-table/candidates-table.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AddCandidateFormComponent, CandidatesTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Client';
}
