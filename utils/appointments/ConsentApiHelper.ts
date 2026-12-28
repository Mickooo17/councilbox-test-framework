import { APIRequestContext } from '@playwright/test';
import { ApiAuthHelper } from '../ApiAuthHelper';

/** `subjectType` values of the consents a participant can answer without a signature or biometrics. */
export const CONSENT_TYPE = {
  confirmation: 9,
  multipleAnswers: 11,
  form: 12,
} as const;

export interface CreateConsentOptions {
  type: keyof typeof CONSENT_TYPE;
  title: string;
  /** Answers to choose from (multiple answers) or fields to fill in (form). */
  items?: string[];
}

export class ConsentApiHelper {
  /** Adds the consents to the first procedure of an appointment in the given order and opens each one for voting. */
  static async addOpenConsents(
    requestContext: APIRequestContext,
    councilId: number,
    consents: CreateConsentOptions[]
  ): Promise<void> {
    // Without its procedure a consent reaches the participant, but not the professional's live room
    const { council } = await this.send(
      requestContext,
      'query CouncilProcedures($councilId: Int!) { council(id: $councilId) { procedures { id } } }',
      { councilId }
    );
    const procedureId = council?.procedures?.[0]?.id;
    if (!procedureId) {
      throw new Error(`Appointment #${councilId} has no procedure to add consents to`);
    }

    for (const [index, consent] of consents.entries()) {
      const agenda = {
        councilId,
        procedureId,
        agendaSubject: consent.title,
        description: `<p>${consent.title}</p>`,
        subjectType: CONSENT_TYPE[consent.type],
        orderIndex: index + 1,
      };

      const agendaId = consent.items
        ? (await this.send(
          requestContext,
          `mutation AddCustomAgenda($agenda: AgendaInput!, $options: PollOptionsInput!, $items: [PollItemInput]!) {
            addCustomAgenda(agenda: $agenda, options: $options, items: $items) { id }
          }`,
          { agenda, options: { maxSelections: 1 }, items: consent.items.map(value => ({ value })) }
        )).addCustomAgenda?.id
        : (await this.send(
          requestContext,
          'mutation AddAgenda($agenda: AgendaInput) { addAgenda(agenda: $agenda) { id } }',
          { agenda }
        )).addAgenda?.id;

      const opened = await this.send(
        requestContext,
        'mutation OpenAgendaVoting($agendaId: Int!) { openAgendaVoting(agendaId: $agendaId) { success message } }',
        { agendaId }
      );
      if (!opened.openAgendaVoting?.success) {
        throw new Error(`Voting did not open for consent "${consent.title}": ${JSON.stringify(opened)}`);
      }
    }
  }

  private static async send(requestContext: APIRequestContext, query: string, variables: Record<string, unknown>) {
    const { graphqlUrl, headers } = await ApiAuthHelper.getAuthHeaders(requestContext, { preferSessionFile: false });
    const response = await requestContext.post(graphqlUrl, { headers, data: { query, variables } });
    const text = await response.text();
    const body = response.ok() ? JSON.parse(text) : undefined;
    if (!body || body.errors?.length) {
      throw new Error(`Consent API request failed with HTTP ${response.status()}: ${text}`);
    }
    return body.data;
  }
}
