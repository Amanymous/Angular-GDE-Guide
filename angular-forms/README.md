Features of Template Driven Forms

Two way binding
Use [(ngModel)] to connect form inputs directly to the componentpropertise.
[] take the value and () updates the value
You need two way binding when using Template Driven Forms

Validation
Add validation rules using attributes like required,minLength, and angular validation classes:
ng-valid: Valid input
ng-invalid: InValid input
ng-dirty: Modified input
ng-pristine: Unmodified input

Form State Management:
Angular tracks formstates such as:
valid/invalid
dirty/pristine
touched/untouched

What is ngModel?
ngModel is a directive in angular
Used for two way data binding b/w the template and the component.
It keeps the form input's value synchronized with the corresponding property in the component.

How ngModel works?
The synatx for using ngModel is [(ngModel)]
[]: Property binding (updates the view when the model changes)
(): Event binding (updates the model when view changes example entering value in input field)

Single Source of Truth:
With ngModel, the input value in the template and property in the component always in sync.

Advantages of Template Driven Forms:
Easy to implement and understand for smaller forms.
Minimal Typescript code most logic is in the template.
Leverage Angular's built in directives for validation.

Limitations of Template Driven Forms:
Less scalable for complex or dynamic forms.
Debugging and testing can be challenging for larger forms.
Lacks the fine-grained control offered by Reactive Forms.

When to use Template Driven Forms?
Simple Forms: Registeration forms, login forms, etc.
Less Dynamic Forms: Forms without dynamic controls or complex validation logic.

Why use novalidate in angular forms?

Prevent Browser Validation Interference:
By default, browser automatically validate form inputs based on attributes
like required,min,max,etc.
This can interfere with Angular's validation logic and provide inconsistent
user feeback.
Adding novalidate ensures that only Angular's validation is applied.

Customized Feedback:
Angular allows you to create dynamic and custom validation messsage which
is not possible with the browsers built in validation.
Disabling browser validation ensures that user see only your custom message

Support for Advanced Use Cases:
Angular supports complex validations,like cross-field validation and
asynchronous validation which browser cannot handle.

Why Reactive Forms in Angular?

Reactive Forms in Angular provide a model-driven approach to handling form inputs.

Unlike Template-Driven Forms, Reactive Forms give you complete control over the form's state, structure, and validations programmatically using the
FormControl,
FormGroup, and
FormBuilder APIs.

Key concepts of Reactive Forms?

FormControl: Represents a single form field.

Tracks the value and validation status of an individual form control.

Created using new FormControl().

FormGroup: Represents a group of form controls.

Used to group multiple related FormControl instances.

Created using new FormGroup().

FormBuilder: A service to simplify the creation of FormGroup and FormControl.

Reduces boilerplate code.

Validation:

Synchronous and Asynchronous validations can be applied.

Angular provides built-in validators like Validators.required, Validators.min, etc., and allows custom validators.

## **FormGroup vs FormBuilder**

### **FormGroup**

**Definition**
A class used to explicitly define and manage form controls, groups, and arrays.

**Syntax**
Requires manual creation of `FormControl`, `FormGroup`, and `FormArray`.

**Complexity**
Verbose, suitable for small forms or when detailed control over form initialization is required.

**Use Case**
Useful when you need precise and explicit control over the structure of the form.

**Dynamic Form Creation**
Requires manual addition of controls to `FormArray`.

---

### **FormBuilder**

**Definition**
A service provided by Angular to simplify form creation using helper methods.

**Syntax**
Uses concise methods like `group()`, `control()`, and `array()` to reduce boilerplate code.

**Complexity**
Simplifies form creation, ideal for large or complex forms.

**Use Case**
Preferred for building forms faster and with less code.

**Dynamic Form Creation**
Easier with `FormBuilder.array()` to add dynamic controls.

FormGroup vs FormBuilder
FormGroup

Form Initialization
const form = new FormGroup({
name: new FormControl('', Validators.required),
email: new FormControl('', Validators.email)
});

Summary
Explicit, verbose, and gives detailed control over form structure.
Better for understanding form mechanics in-depth.

FormBuilder

Form Initialization
import { FormBuilder } from '@angular/forms';

constructor(private fb: FormBuilder) {
const form = this.fb.group({
name: ['', Validators.required],
email: ['', Validators.email]
});
}

Summary
Simplified and concise.
Ideal for larger forms and faster development.
