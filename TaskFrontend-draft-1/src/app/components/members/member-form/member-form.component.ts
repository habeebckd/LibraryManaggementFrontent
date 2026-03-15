import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MemberService } from '../../../services/member.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-2xl mx-auto">
      <h2 class="text-2xl font-bold mb-6">Register New Member</h2>
      
      <form [formGroup]="memberForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-gray-700 mb-1">Name</label>
          <input formControlName="name" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="memberForm.get('name')?.touched && memberForm.get('name')?.invalid" class="text-red-500 text-sm mt-1">Name is required.</div>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Email</label>
          <input formControlName="email" type="email" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="memberForm.get('email')?.touched && memberForm.get('email')?.hasError('required')" class="text-red-500 text-sm mt-1">Email is required.</div>
          <div *ngIf="memberForm.get('email')?.touched && memberForm.get('email')?.hasError('email')" class="text-red-500 text-sm mt-1">Please enter a valid email address.</div>
        </div>

        <div>
          <label class="block text-gray-700 mb-1">Phone</label>
          <input formControlName="phone" type="text" class="w-full p-2 border rounded focus:ring-blue-500" />
          <div *ngIf="memberForm.get('phone')?.touched && memberForm.get('phone')?.invalid" class="text-red-500 text-sm mt-1">Phone is required.</div>
        </div>

        <div class="flex justify-end space-x-3 pt-4 border-t">
          <button type="button" routerLink="/members" class="px-4 py-2 border rounded hover:bg-gray-100">Cancel</button>
          <button type="submit" [disabled]="memberForm.invalid" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">Register Member</button>
        </div>
      </form>
    </div>
  `
})
export class MemberFormComponent {
  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private router = inject(Router);

  memberForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required]
  });

  onSubmit() {
    if (this.memberForm.valid) {
      this.memberService.register(this.memberForm.value as any).subscribe({
        next: () => this.router.navigate(['/members']),
        error: (err: any) => alert('Error registering member: ' + err.message)
      });
    }
  }
}
