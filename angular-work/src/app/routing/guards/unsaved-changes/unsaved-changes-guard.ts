import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';

export interface CanComponentDeactivate {
  canDeactivate: () => boolean | Observable<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState
) => {
  console.log('Deactive');
  debugger;

  // Check if component has unsaved changes and can handle accordingly
  return component.canDeactivate ? component.canDeactivate() : true;
};
