import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-edit-project',
  imports: [FormsModule],
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.css',
})
export class EditProject {
  projectData = '';
  isSaved = false;

  save() {
    this.isSaved = true;
    alert('Project saved!');
  }

  // This method will be called bt yhe unsavedChangesGuard to check for unsaved changes
  canDeactivate(): boolean | Observable<boolean> {
    if (!this.isSaved) {
      return confirm('You have unsaved changes.Do you really want to leave?');
    }
    return true;
  }
}
