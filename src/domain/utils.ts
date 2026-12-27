import { UUID_REGEX } from "./consts";
import type { Machine, MachineId } from "./Machine";
import { type Status, type WorkOrder, type WorkOrderId } from "./WorkOrder";

// Plain objects only: null and arrays are also typeof "object", so they are rejected explicitly.
const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isNonBlankString = (value: unknown): value is string =>
    typeof value === "string" && value.trim() !== "";

// instanceof alone accepts `new Date("nonsense")`, whose time is NaN.
const isValidDate = (value: unknown): value is Date =>
    value instanceof Date && !Number.isNaN(value.getTime());

// The two id predicates are promises the compiler cannot verify: the brand does not exist at runtime.
const isId = (id: unknown): id is WorkOrderId =>
    isNonBlankString(id) && UUID_REGEX.test(id);

const isMachineId = (id: unknown): id is MachineId => isNonBlankString(id);

const isPriority = (value: unknown): value is string =>
    typeof value === "string" && ["Low", "Medium", "High", "Critical"].includes(value);

const isStatus = (value: unknown): value is Status => {
    if (!isRecord(value)) return false;
    switch (value.kind) {
        case "Open":
            return true;
        case "In progress":
            return isNonBlankString(value.assignee) && isValidDate(value.startDate);
        case "Done":
            return isValidDate(value.completionDate);
        case "Cancelled":
            return isNonBlankString(value.reason);
        default:
            return false;
    }
};

const isMachine = (value: unknown): value is Machine =>
    isRecord(value) &&
    isMachineId(value.id) &&
    isNonBlankString(value.name) &&
    isNonBlankString(value.location);

export const isValidWorkOrder = (order: unknown): order is WorkOrder =>
    isRecord(order) &&
    isId(order.id) &&
    isMachine(order.machine) &&
    isNonBlankString(order.title) &&
    (order.description === undefined || typeof order.description === "string") &&
    isPriority(order.priority) &&
    isStatus(order.status) &&
    isValidDate(order.createdDate);