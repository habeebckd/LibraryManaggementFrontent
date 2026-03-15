import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { MemberService } from '../../../services/member.service';
import { Member } from '../../../models/member.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white p-6 rounded shadow-sm">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold">Members</h2>
        <button routerLink="/members/add" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Register Member</button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-gray-50 text-gray-700 uppercase border-b">
            <tr>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Contact</th>
              <th class="px-4 py-3">Joined</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let member of members" class="border-b hover:bg-gray-50">
              <td class="px-4 py-3 font-medium text-gray-900">{{ member.name }}</td>
              <td class="px-4 py-3">
                <div>{{ member.email }}</div>
                <div class="text-xs text-gray-500">{{ member.phone }}</div>
              </td>
              <td class="px-4 py-3">{{ member.membershipDate | date }}</td>
              <td class="px-4 py-3">
                <span *ngIf="member.isActive" class="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">Active</span>
                <span *ngIf="!member.isActive" class="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">Deactivated</span>
              </td>
              <td class="px-4 py-3 space-x-2">
                <button [routerLink]="['/members', member.id, 'history']" class="text-blue-600 hover:underline">History</button>
                <button *ngIf="member.isActive" (click)="deactivate(member.id)" class="text-yellow-600 hover:underline">Deactivate</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class MemberListComponent {
  memberService = inject(MemberService);
  members: Member[] = [];

  ngOnInit() {
    this.loadMembers();
  }

  loadMembers() {
    this.memberService.getAll().subscribe((m: Member[]) => this.members = m);
  }

  deactivate(id: number) {
    if (confirm('Deactivate this member? They will not be able to borrow books.')) {
      this.memberService.deactivate(id).subscribe(() => this.loadMembers());
    }
  }
}
