import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConsultationRequest, FreeSlot, OwnAppointment } from '../domains/Appointment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  url = 'http://localhost:8080/api/public/';
  urlPrivate = 'http://localhost:8080/api/my-appointments';

  constructor(private httpClient: HttpClient) {}

  fetchFreeSlots(date: string, providerId: number): Observable<FreeSlot[]> {
    return this.httpClient.get<FreeSlot[]>(
      `${this.url}resources/${providerId}/free-slots?date=${date}`
    );
  }

  bookConsultation(request: ConsultationRequest): Observable<OwnAppointment> {
    return this.httpClient.post<OwnAppointment>(this.urlPrivate, request);
  }

  fetchOwnAppointments(): Observable<OwnAppointment[]> {
    return this.httpClient.get<OwnAppointment[]>(this.urlPrivate);
  }

  cancelAppointment(id: number): Observable<OwnAppointment> {
    return this.httpClient.put<OwnAppointment>(`${this.urlPrivate}/${id}/cancel`, null);
  }
}
