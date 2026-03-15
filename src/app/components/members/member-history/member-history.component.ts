import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MemberService } from '../../../services/member.service';
import { MemberHistory } from '../../../models/member.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-member-history',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="bg-white p-6 rounded shadow-sm max-w-4xl mx-auto border-t-4 border-indigo-500">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-gray-800">Borrowing History</h2>
        <button routerLink="/members" class="text-indigo-600 hover:text-indigo-800 flex items-center">
          <span class="mr-1">&larr;</span> Back to Members
        </button>
      </div>

      <div *ngIf="history$ | async as history; else loading">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-gray-50 text-gray-700 uppercase border-b">
              <tr>
                <th class="px-4 py-3">Book Title</th>
                <th class="px-4 py-3">Borrowed</th>
                <th class="px-4 py-3">Expected Return</th>
                <th class="px-4 py-3">Actual Return</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Fine</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of history" class="border-b hover:bg-gray-50 transition-colors">
                <td class="px-4 py-3 font-medium">{{ item.bookTitle }}</td>
                <td class="px-4 py-3 text-xs text-gray-600">{{ item.borrowDate | date:'mediumDate' }}</td>
                <td class="px-4 py-3 text-xs text-gray-600">{{ item.expectedReturnDate | date:'mediumDate' }}</td>
                <td class="px-4 py-3 text-xs">
                  <span *ngIf="item.actualReturnDate">{{ item.actualReturnDate | date:'mediumDate' }}</span>
                  <span *ngIf="!item.actualReturnDate" class="text-gray-400">Not returned</span>
                </td>
                <td class="px-4 py-3">
                  <span [ngClass]="{
                    'bg-blue-100 text-blue-800': item.status === 'Active',
                    'bg-green-100 text-green-800': item.status === 'Returned',
                    'bg-red-100 text-red-800': item.status === 'Overdue'
                  }" class="text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {{ item.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right font-bold" [class.text-red-600]="item.fine > 0">
                  {{ item.fine | currency:'EGP' }}
                </td>
              </tr>
              <tr *ngIf="history.length === 0">
                <td colspan="6" class="px-4 py-10 text-center text-gray-500">This member has no borrowing history.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <ng-template #loading>
        <div class="flex flex-col items-center py-12">
          <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4"></div>
          <p class="text-gray-500 animate-pulse">Loading history...</p>
        </div>
      </ng-template>
    </div>
  `
})
export class MemberHistoryComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private memberService = inject(MemberService);

    history$!: Observable<MemberHistory[]>;

    ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        if (id) {
            this.history$ = this.memberService.getHistory(id);
        }
    }
}
