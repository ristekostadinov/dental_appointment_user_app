import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AppointmentService } from './appointment.service';

describe('AppointmentService', () => {
  let service: AppointmentService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(AppointmentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('asks for the free slots of one clinic and day', () => {
    service.fetchFreeSlots('2027-01-11', 3).subscribe();
    http.expectOne('http://localhost:8080/api/public/resources/3/free-slots?date=2027-01-11').flush([]);
  });

  it('books, lists and cancels through the patient address', () => {
    const url = 'http://localhost:8080/api/my-appointments';
    const request = { resourceId: 3, dentalServiceId: 1, fromDateTime: '2027-01-11T09:00:00+01:00' };

    service.bookConsultation(request).subscribe();
    const booking = http.expectOne({ method: 'POST', url });
    expect(booking.request.body).toEqual(request);
    booking.flush({});

    service.fetchOwnAppointments().subscribe();
    http.expectOne({ method: 'GET', url }).flush([]);

    service.cancelAppointment(7).subscribe();
    http.expectOne({ method: 'PUT', url: `${url}/7/cancel` }).flush({});
  });
});
