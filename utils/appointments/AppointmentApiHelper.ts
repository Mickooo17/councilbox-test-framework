import { APIRequestContext } from '@playwright/test';
import envConfig from '../../global-env';
import { ApiAuthHelper } from '../ApiAuthHelper';
import {
  AppointmentDataStore,
  CreatedAppointmentData,
  ParticipantDetails,
} from './AppointmentDataStore';

export interface CreateAppointmentApiOptions {
  companyId?: number;
  procedureId?: number;
  procedureTitle?: string;
  /** 5 = video-appointment (default), 6 = process, 7 = in-person appointment. Must match the type of the procedure. */
  councilType?: number;
  dateStart?: Date;
  durationMinutes?: number;
  participant?: Partial<ParticipantDetails>;
  observations?: string;
  internalNotes?: string;
}

export class AppointmentApiHelper {
  /**
   * Creates an appointment via GraphQL API, automatically saves the result into AppointmentDataStore,
   * and returns the created appointment data object.
   */
  static async createAppointment(
    requestContext: APIRequestContext,
    options: CreateAppointmentApiOptions = {}
  ): Promise<CreatedAppointmentData> {
    const defaults = envConfig.defaults;
    const companyId = options.companyId ?? defaults.companyId;
    let procedureId = options.procedureId ?? defaults.procedureId;
    let procedureTitle = options.procedureTitle ?? defaults.procedureTitle;
    if (procedureId === 3524) {
      procedureId = defaults.procedureId;
      if (procedureTitle === 'ALL in ONE') {
        procedureTitle = defaults.procedureTitle;
      }
    }

    // Default to an upcoming slot on TODAY (UTC) so the appointment is always visible
    // under OVAC's default "This week" filter and Calendar View — even on Sundays and late nights.
    const now = Date.now();
    let startDate: Date;
    if (options.dateStart) {
      startDate = options.dateStart;
    } else {
      const endOfTodayUtc = new Date(now);
      endOfTodayUtc.setUTCHours(23, 50, 0, 0);
      const twoHoursAhead = new Date(now + 2 * 60 * 60 * 1000);
      if (twoHoursAhead <= endOfTodayUtc) {
        startDate = twoHoursAhead;
      } else if (now + 5 * 60 * 1000 <= endOfTodayUtc.getTime()) {
        startDate = new Date(now + 5 * 60 * 1000);
      } else {
        startDate = endOfTodayUtc;
      }
    }
    const durationMs = (options.durationMinutes ?? 15) * 60 * 1000;
    const endDate = new Date(startDate.getTime() + durationMs);

    const participant: ParticipantDetails = {
      ...defaults.participant,
      ...options.participant,
    };

    // Authenticate and build GraphQL headers
    const { graphqlUrl, headers } = await ApiAuthHelper.getAuthHeaders(requestContext, {
      preferSessionFile: false,
    });

    const mutationQuery = `
      mutation CreateAppointment(
        $council: CouncilInput!,
        $participant: ParticipantInput!,
        $proceduresIds: [Int]
      ) {
        createAppointment(
          council: $council,
          participant: $participant,
          proceduresIds: $proceduresIds
        ) {
          id
          name
          caseNumber
          externalId
          dateStart
          dateEnd
          state
        }
      }
    `;

    const response = await requestContext.post(graphqlUrl, {
      headers,
      data: {
        operationName: 'CreateAppointment',
        query: mutationQuery,
        variables: {
          council: {
            name: procedureTitle,
            companyId: companyId,
            councilType: options.councilType ?? 5,
            statuteId: procedureId,
            dateStart: startDate.toISOString(),
            dateEnd: endDate.toISOString(),
            language: 'en',
            observations: options.observations ?? 'Automated test appointment',
            internalNotes: options.internalNotes ?? 'Created via AppointmentApiHelper',
          },
          proceduresIds: [procedureId],
          participant: {
            dni: participant.dni,
            idCardType: participant.idCardType,
            name: participant.name,
            surname: participant.surname,
            phone: participant.phone,
            email: participant.email,
            zipcode: participant.zipcode,
          },
        },
      },
    });

    if (!response.ok()) {
      throw new Error(`CreateAppointment HTTP error status ${response.status()}: ${await response.text()}`);
    }

    const body = await response.json();
    if (body.errors && body.errors.length > 0) {
      throw new Error(`CreateAppointment GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
    }

    const created = body.data?.createAppointment;
    if (!created || !created.id) {
      throw new Error(`CreateAppointment returned empty or invalid data: ${JSON.stringify(body)}`);
    }

    const appData: CreatedAppointmentData = {
      id: created.id,
      name: created.name || procedureTitle,
      caseNumber: created.caseNumber,
      externalId: created.externalId || null,
      dateStart: created.dateStart,
      dateEnd: created.dateEnd,
      state: created.state,
      procedureId,
      procedureTitle,
      companyId,
      participant,
      createdTimeMs: Date.now(),
    };

    // Save to data store
    AppointmentDataStore.saveAppointment(appData);

    return appData;
  }

  /**
   * Cancels an appointment via GraphQL API (`cancelAppointment` mutation).
   * Automatically updates AppointmentDataStore.
   */
  static async cancelAppointment(
    requestContext: APIRequestContext,
    councilId: number,
    options: { reason?: string; message?: string } = {}
  ): Promise<boolean> {
    const reason = options.reason ?? 'unavailable';
    const message = options.message ?? 'Canceled for automated test verification';

    const { graphqlUrl, headers } = await ApiAuthHelper.getAuthHeaders(requestContext, {
      preferSessionFile: false,
    });

    const mutationQuery = `
      mutation CancelAppointment($councilId: Int!, $message: String!, $reason: String) {
        cancelAppointment(councilId: $councilId, message: $message, reason: $reason) {
          success
          message
        }
      }
    `;

    const response = await requestContext.post(graphqlUrl, {
      headers,
      data: {
        operationName: 'CancelAppointment',
        query: mutationQuery,
        variables: {
          councilId,
          message,
          reason,
        },
      },
    });

    if (!response.ok()) {
      throw new Error(`CancelAppointment HTTP error status ${response.status()}: ${await response.text()}`);
    }

    const body = await response.json();
    if (body.errors && body.errors.length > 0) {
      throw new Error(`CancelAppointment GraphQL error: ${JSON.stringify(body.errors, null, 2)}`);
    }

    const result = body.data?.cancelAppointment;
    if (!result || !result.success) {
      throw new Error(`CancelAppointment failed: ${JSON.stringify(body)}`);
    }

    AppointmentDataStore.updateAppointment(councilId, {
      state: 40,
      cancelReason: reason,
      cancelMessage: message,
    });

    console.log(`[AppointmentApiHelper] Successfully canceled appointment ID #${councilId}`);
    return true;
  }
}
