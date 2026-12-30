export interface FreeSlot {
  /** Clinic time with its offset, e.g. 2027-01-11T09:00:00+01:00 */
  fromDateTime: string;
  toDateTime: string;
  /** Whether a patient who books this slot now can still cancel it online */
  cancellable: boolean;
}

export interface ConsultationRequest {
  resourceId: number;
  dentalServiceId: number;
  fromDateTime: string;
}

export interface OwnAppointment {
  id: number;
  resourceName: string;
  dentalServiceName: string;
  fromDateTime: string;
  toDateTime: string;
  type: 'CONSULTATION' | 'TREATMENT';
  status: string;
  cancellable: boolean;
}
