import type { Machine, MachineId } from "./Machine";
import type { WorkOrder, WorkOrderId } from "./WorkOrder";
import { describe, expect, it } from "vitest";

import { isValidWorkOrder } from "./utils";

const machineMock: Machine = {
    id: "1" as MachineId,
    name: "Ion implantation system",
    location: "Cleanroom"
};

const workOrderMock: WorkOrder = {
    id: "a3bb189e-8bf9-3888-9912-ace4e6543002" as WorkOrderId,
    title: "A work order mock",
    machine: machineMock,
    description: "A test work order",
    priority: "Low",
    status: { kind: "Open" },
    createdDate: new Date('01-01-2026'),
}

const workOrderNoDesc: WorkOrder = { ...workOrderMock, description: undefined }
const workOrderInProgress: WorkOrder = { ...workOrderMock, status: { kind: "In progress", assignee: "someone", startDate: new Date() } }
const workOrderDone: WorkOrder = { ...workOrderMock, status: { kind: "Done", completionDate: new Date() } }
const workOrderCancelled: WorkOrder = { ...workOrderMock, status: { kind: "Cancelled", reason: "some reason" } }


describe('tests WorkOrder validation', () => {
    it.each([
        workOrderMock,
        workOrderNoDesc,
        workOrderInProgress,
        workOrderDone,
        workOrderCancelled
    ])("Valid order return true", (order) => {
        expect(isValidWorkOrder(order)).toBe(true);
    })

    it.each([
        { ...workOrderMock, id: "1234" },
        { ...workOrderMock, id: "  " },
        { ...workOrderMock, id: "" },
        { ...workOrderMock, id: 1 },
        { ...workOrderMock, id: undefined },
        { ...workOrderMock, id: null },
    ])("Checks invalid order id: $id", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, title: "  " },
        { ...workOrderMock, title: "" },
        { ...workOrderMock, title: 1234 },
        { ...workOrderMock, title: undefined },
        { ...workOrderMock, title: null },
    ])("Checks invalid order title: $title", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, machine: 1234 },
        { ...workOrderMock, machine: null },
        { ...workOrderMock, machine: {} },
        { ...workOrderMock, machine: { ...machineMock, id: undefined } },
        { ...workOrderMock, machine: { ...machineMock, name: "" } },
        { ...workOrderMock, machine: { ...machineMock, location: "" } },

    ])("Checks invalid order machine: $machine", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, description: 1234 },
    ])("Checks invalid order description: $description", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, priority: 1234 },
        { ...workOrderMock, priority: "abc" },
    ])("Checks invalid order priority: $priority", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, status: 1234 },
        { ...workOrderMock, status: undefined },
        { ...workOrderMock, status: { kind: "Something" } },
        { ...workOrderMock, status: { kind: "In progress", assignee: "someone", startDate: new Date('nonsense') } },
        { ...workOrderMock, status: { kind: "In progress", assignee: "", startDate: new Date() } },
        { ...workOrderMock, status: { kind: "Done", completionDate: new Date('nonsense') } },
        { ...workOrderMock, status: { kind: "Cancelled", reason: "" } },
    ])("Checks invalid order status: $status", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })

    it.each([
        { ...workOrderMock, createdDate: 1234 },
        { ...workOrderMock, createdDate: new Date('nonsense') }
    ])("Checks invalid order createdDate: $createdDate", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);
    })
}) 