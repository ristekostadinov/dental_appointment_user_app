import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';

import { AppointmentService } from '../../services/appointment.service';
import { DentalServiceManager } from '../../services/dental-service.service';
import { ProviderService } from '../../services/provider.service';
import { ScheduleAppointmentComponent } from './schedule-appointment.component';

describe('ScheduleAppointmentComponent', () => {
  let component: ScheduleAppointmentComponent;
  let fixture: ComponentFixture<ScheduleAppointmentComponent>;
  let service: jasmine.SpyObj<AppointmentService>;

  const soon = { fromDateTime: '2027-01-11T09:00:00+01:00', toDateTime: '2027-01-11T09:30:00+01:00', cancellable: false };
  const later = { fromDateTime: '2027-01-11T15:00:00+01:00', toDateTime: '2027-01-11T15:30:00+01:00', cancellable: true };

  beforeEach(async () => {
    service = jasmine.createSpyObj('AppointmentService', ['fetchFreeSlots', 'bookConsultation']);
    service.fetchFreeSlots.and.returnValue(of([soon, later]));
    await TestBed.configureTestingModule({
      imports: [ScheduleAppointmentComponent, NoopAnimationsModule],
      providers: [
        { provide: AppointmentService, useValue: service },
        { provide: ProviderService, useValue: { getProviderById: () => of({ id: 3, name: 'Clinic' }) } },
        { provide: DentalServiceManager, useValue: { getDentalServiceById: () => of({ id: 1, name: 'Braces' }) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ScheduleAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    const date = fixture.nativeElement.querySelector('input[type=date]');
    date.value = '2027-01-11';
    date.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  });

  const text = () => fixture.nativeElement.textContent;
  const pick = (index: number) => {
    fixture.nativeElement.querySelectorAll('input[type=radio]')[index].click();
    fixture.detectChanges();
  };

  it('shows the free slots in clinic time', () => {
    expect(service.fetchFreeSlots).toHaveBeenCalledOnceWith('2027-01-11', 3);
    expect(text()).toContain('09:00');
    expect(text()).toContain('15:00');
  });

  it("warns before booking a slot that can't be cancelled online", () => {
    pick(0);
    expect(text()).toContain("can't be cancelled online");
    pick(1);
    expect(text()).not.toContain("can't be cancelled online");
  });

  it('books the chosen slot without sending the patient', () => {
    service.bookConsultation.and.returnValue(of({} as any));
    pick(1);
    component.confirmAppointment();
    expect(service.bookConsultation).toHaveBeenCalledOnceWith(
      { resourceId: 3, dentalServiceId: 1, fromDateTime: later.fromDateTime });
    expect(component.showSuccessModal).toBeTrue();
  });

  it('tells a taken slot from a missing login', () => {
    for (const [status, message] of [[409, 'Someone else'], [401, 'log in'], [500, 'could not be booked']] as const) {
      service.bookConsultation.and.returnValue(throwError(() => ({ status })));
      fixture.detectChanges();
      pick(1);
      component.confirmAppointment();
      expect(component.errorMessage).toContain(message);
    }
  });
});
