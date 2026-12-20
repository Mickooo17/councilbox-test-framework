import { APIRequestContext } from '@playwright/test';
import { AppointmentApiHelper } from './appointments/AppointmentApiHelper';
import { ProcedureApiHelper } from './procedures/ProcedureApiHelper';
import { UserApiHelper } from './users/UserApiHelper';

interface CleanupTask {
  label: string;
  run: () => Promise<unknown>;
}

/**
 * Tracks resources created by a single test and cleans them up automatically
 * during fixture teardown — even if the test fails or times out.
 *
 * Usage:
 *   const user = await UserApiHelper.createUser(request);
 *   cleanup.trackUser(user.id);
 */
export class CleanupTracker {
  private readonly customTasks: CleanupTask[] = [];
  private readonly appointmentIds = new Set<number>();
  private readonly procedureIds = new Set<string>();
  private readonly userIds = new Set<string>();

  /** Register a created user ID to be deleted via API during teardown. */
  trackUser(userId: number | string | undefined | null): void {
    if (userId !== undefined && userId !== null && String(userId).trim() !== '') {
      this.userIds.add(String(userId));
    }
  }

  /** Register a created procedure ID to be deleted via API during teardown. */
  trackProcedure(procedureId: number | string | undefined | null): void {
    if (procedureId !== undefined && procedureId !== null && String(procedureId).trim() !== '') {
      this.procedureIds.add(String(procedureId));
    }
  }

  /** Register a created appointment ID to be canceled via API during teardown. */
  trackAppointment(appointmentId: number | undefined | null): void {
    if (typeof appointmentId === 'number' && !Number.isNaN(appointmentId) && appointmentId > 0) {
      this.appointmentIds.add(appointmentId);
    }
  }

  /** Register any custom async cleanup callback (executed in LIFO order before ID cleanups). */
  add(label: string, run: () => Promise<unknown>): void {
    this.customTasks.push({ label, run });
  }

  /** Execute all registered cleanups safely without throwing into the test result. */
  async runAll(request: APIRequestContext): Promise<void> {
    // 1. Custom tasks in LIFO order (child resources before parents)
    for (let i = this.customTasks.length - 1; i >= 0; i--) {
      const task = this.customTasks[i]!;
      try {
        await task.run();
      } catch (err) {
        console.warn(`[cleanup] Custom task "${task.label}" failed:`, err);
      }
    }
    this.customTasks.length = 0;

    // 2. Cancel tracked appointments
    for (const apptId of this.appointmentIds) {
      try {
        await AppointmentApiHelper.cancelAppointment(request, apptId, {
          reason: 'unavailable',
          message: 'Automated teardown cleanup',
        });
      } catch (err) {
        console.warn(`[cleanup] Failed to cancel appointment #${apptId}:`, err);
      }
    }
    this.appointmentIds.clear();

    // 3. Delete tracked procedures
    if (this.procedureIds.size > 0) {
      const ids = [...this.procedureIds];
      this.procedureIds.clear();
      try {
        await ProcedureApiHelper.deleteProceduresByIds(request, ids, 'Automated teardown cleanup');
      } catch (err) {
        console.warn(`[cleanup] Failed to delete procedures [${ids.join(', ')}]:`, err);
      }
    }

    // 4. Delete tracked users individually so one failure doesn't block the rest
    for (const userId of this.userIds) {
      try {
        await UserApiHelper.deleteUser(request, userId);
      } catch (err) {
        console.warn(`[cleanup] Failed to delete user #${userId}:`, err);
      }
    }
    this.userIds.clear();
  }
}
