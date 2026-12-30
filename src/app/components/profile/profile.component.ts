import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AppointmentService } from '../../services/appointment.service';
import { OwnAppointment } from '../../domains/Appointment';
import { DatePipe } from '@angular/common';
import { ModalComponent } from "../shared/modal/modal.component";

@Component({
    selector: 'app-profile',
    imports: [DatePipe, ModalComponent],
    templateUrl: './profile.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{
  appointments: OwnAppointment[] = [];

  showSuccessfulModal: boolean = false;
  showErrorModal: boolean = false;
  errorMessage = '';

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(){
    this.appointmentService.fetchOwnAppointments().subscribe({
      next: (appointments) => (this.appointments = appointments),
      error: () => this.showError($localize`Your appointments could not be loaded. Please log in again.`),
    });
  }

  cancelAppointment(id: number){
    this.appointmentService.cancelAppointment(id).subscribe({
      next: () => {
        this.showSuccessfulModal = true;
        this.loadAppointments();
      },
      error: () => {
        // The limit may have passed while the page was open
        this.showError($localize`This appointment can't be cancelled online anymore. Please call the clinic.`);
        this.loadAppointments();
      },
    });
  }

  isUpcoming(appointment: OwnAppointment): boolean {
    return new Date(appointment.fromDateTime) > new Date();
  }

  private showError(message: string) {
    this.errorMessage = message;
    this.showErrorModal = true;
  }
}
