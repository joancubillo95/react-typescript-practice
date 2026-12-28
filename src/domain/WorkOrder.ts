import type { Id } from "./Brand";
import type { Machine } from "./Machine";

export type WorkOrderId = Id<"WorkOrderId">;

export interface WorkOrder {
    readonly id: WorkOrderId;
    machine: Machine;
    title: string;
    description?: string;
    priority: "Low" | "Medium" | "High" | "Critical";
    status: Status;
    createdDate: Date;
}

export const toWorkOrderId = (id: string): WorkOrderId => {
    return id as WorkOrderId;
}

export type CreateWorkOrder = Omit<WorkOrder, "id" | "status" | "createdDate">

export type UpdateWorkOrder = Partial<Omit<WorkOrder, "id" | "machine" | "status" | "createdDate">>

export type Status =
    | { kind: "Open" }
    | { kind: "In progress"; assignee: string; startDate: Date }
    | { kind: "Done"; completionDate: Date }
    | { kind: "Cancelled"; reason: string; }

export const showStatus = (status: Status): string => {
    switch (status.kind) {
        case "Open":
            return "Open, waiting to be started";
        case "In progress":
            return `In progress, assigned to ${status.assignee} since ${status.startDate.toISOString()}`
        case "Done":
            return `Done on ${status.completionDate.toISOString()}`
        case "Cancelled":
            return `Cancelled: ${status.reason}`
        default:
            {
                const _exhaustiveCheck: never = status;
                return `Unknown status: ${JSON.stringify(_exhaustiveCheck)}`;
            }
    }
}