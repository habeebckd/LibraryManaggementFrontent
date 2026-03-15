import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MemberService } from '../../../services/member.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-2xl mx-auto border-t-4 border-blue-600">
      <h2 class="text-2xl font-bold mb-6 text-gray-800">Register New Member</h2>
      
      <form [formGroup]="memberForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Full Name</label>
          <input formControlName="name" type="text" class="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="John Doe" />
          <div *ngIf="memberForm.get('name')?.touched && memberForm.get('name')?.invalid" class="text-red-500 text-sm mt-1">Name is required.</div>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Email Address</label>
          <input formControlName="email" type="email" class="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="john@example.com" />
          <div *ngIf="memberForm.get('email')?.touched && memberForm.get('email')?.invalid" class="text-red-500 text-sm mt-1">Valid email is required.</div>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Phone Number</label>
          <input formControlName="phone" type="text" class="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="+1-555-0101" />
          <div *ngIf="memberForm.get('phone')?.touched && memberForm.get('phone')?.invalid" class="text-red-500 text-sm mt-1">Phone number is required.</div>
        </div>

        <div class="flex justify-end space-x-3 pt-6 border-t mt-6">
          <button type="button" routerLink="/members" class="px-6 py-2 border rounded text-gray-700 hover:bg-gray-100 transition-colors">Cancel</button>
          <button type="submit" [disabled]="memberForm.invalid || isSubmitting" class="px-6 py-2 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-md">
            {{ isSubmitting ? 'Registering...' : 'Register Member' }}
          </button>
        </div>
      </form>

      <!-- Backend Validation Errors -->
      <div *ngIf="backendErrors" class="mt-6 p-4 bg-red-50 border border-red-200 rounded">
        <p class="text-red-800 font-bold mb-1">Validation Failed:</p>
        <ul class="list-disc list-inside text-red-700 text-xs">
          <li *ngFor="let err of backendErrors">{{ err }}</li>
        </ul>
      </div>
    </div>
  `
})
export class MemberFormComponent {
  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private router = inject(Router);

  memberForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    phone: ['', [Validators.required, Validators.maxLength(15)]]
  });

  backendErrors: string[] | null = null;
  isSubmitting = false;

  onSubmit() {
    if (this.memberForm.valid) {
      this.isSubmitting = true;
      this.backendErrors = null;
      this.memberService.create(this.memberForm.value as any).subscribe({
        next: () => this.router.navigate(['/members']),
        error: (err: any) => {
          this.isSubmitting = false;
          if (err.status === 400 && err.error?.errors) {
            this.backendErrors = Object.keys(err.error.errors).map(key => {
              const val = err.error.errors[key];
              return Array.isArray(val) ? val.join(', ') : val;
            });
          } else {
            alert('Error registering member: ' + (err.error?.title || err.message));
          }
        }
      });
    }
  }
}
