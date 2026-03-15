import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member, MemberHistory } from '../models/member.model';

@Injectable({ providedIn: 'root' })
export class MemberService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5081/api/members';

  getAll(): Observable<Member[]> {
    return this.http.get<Member[]>(this.apiUrl);
  }

  create(member: Partial<Member>): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(this.apiUrl, member);
  }

  deactivate(id: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${id}/deactivate`, {});
  }

  getHistory(id: number): Observable<MemberHistory[]> {
    return this.http.get<MemberHistory[]>(`${this.apiUrl}/${id}/history`);
  }
}
