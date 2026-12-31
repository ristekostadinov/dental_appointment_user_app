import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { AppointmentService } from '../../services/appointment.service';
import { ProviderService } from '../../services/provider.service';
import { ProviderWithoutPrice } from '../../domains/Provider';
import { DentalService } from '../../domains/DentalService';
import { DentalServiceManager } from '../../services/dental-service.service';
import { ModalComponent } from '../shared/modal/modal.component';
import { FreeSlot } from '../../domains/Appointment';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'app-schedule-appointment',
    imports: [ModalComponent],
    templateUrl: './schedule-appointment.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './schedule-appointment.component.css'
})
export class ScheduleAppointmentComponent implements OnInit {
  @Input() location!: string;
  @Input() service!: string;
  @Input() provider!: string;

  showErrorModal: boolean = false;
  errorMessage = '';
  showSuccessModal: boolean = false;

  dentalServiceProvider!: ProviderWithoutPrice;
  dentalService!: DentalService;

  selectedDate: string = '';
  freeSlots: FreeSlot[] = [];
  selectedSlot: FreeSlot | null = null;
  loading = false;
  // sv-SE formats dates as yyyy-mm-dd, which the date input needs
  today: string = new Date().toLocaleDateString('sv-SE');

  constructor(
    private appointmentService: AppointmentService,
    private providerService: ProviderService,
    private dentalServiceManager: DentalServiceManager
  ) {}
  ngOnInit(): void {
    this.providerService
      .getProviderById(this.provider)
      .subscribe((response) => {
        this.dentalServiceProvider = response;
      });

    this.dentalServiceManager
      .getDentalServiceById(this.service)
      .subscribe((response) => {
        this.dentalService = response;
      });
  }

  onDateChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedDate = input.value;
    this.fetchFreeSlots();
  }

  fetchFreeSlots(): void {
    this.selectedSlot = null;
    this.freeSlots = [];
    if (!this.selectedDate) return;

    this.loading = true;
    this.appointmentService
      .fetchFreeSlots(this.selectedDate, this.dentalServiceProvider.id)
      .subscribe({
        next: (slots) => {
          this.freeSlots = slots;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.showError($localize`The free slots could not be loaded. Please try again.`);
        },
      });
  }

  /** The clinic's local time, whatever time zone the browser is in. */
  timeOf(slot: FreeSlot): string {
    return slot.fromDateTime.slice(11, 16);
  }

  selectSlot(slot: FreeSlot) {
    this.selectedSlot = slot;
  }

  confirmAppointment() {
    if (!this.selectedSlot) return;

    this.appointmentService
      .bookConsultation({
        resourceId: this.dentalServiceProvider.id,
        dentalServiceId: this.dentalService.id,
        fromDateTime: this.selectedSlot.fromDateTime,
      })
      .subscribe({
        next: () => {
          this.showSuccessModal = true;
          this.fetchFreeSlots();
        },
        error: (error: HttpErrorResponse) => this.onBookingError(error),
      });
  }

  private onBookingError(error: HttpErrorResponse) {
    if (error.status === 401 || error.status === 403) {
      this.showError($localize`Please log in as a patient to book a consultation.`);
    } else if (error.status === 409) {
      this.showError($localize`Someone else has just booked this slot. Please choose another one.`);
      this.fetchFreeSlots();
    } else {
      this.showError($localize`The consultation could not be booked. Please try again.`);
    }
  }

  private showError(message: string) {
    this.errorMessage = message;
    this.showErrorModal = true;
  }
}
