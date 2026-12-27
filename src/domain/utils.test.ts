import type { Machine, MachineId } from "./Machine";
import type { WorkOrder, WorkOrderId } from "./WorkOrder";
import { describe, expect, it, test } from "vitest";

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



describe('tests WorkOrder validation', () => {
    test('Valid order return true', () => {
        expect(isValidWorkOrder(workOrderMock)).toBe(true);
    })

    it.each([
        { ...workOrderMock, id: "1234" },
        { ...workOrderMock, id: "  " },
        { ...workOrderMock, id: "" },
        { ...workOrderMock, id: 1 },
        { ...workOrderMock, id: undefined },
        { ...workOrderMock, id: null },
    ])("Checks invalid order $id", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);

    })
    it.each([
        { ...workOrderMock, title: "  " },
        { ...workOrderMock, title: "" },
        { ...workOrderMock, title: 1234 },
        { ...workOrderMock, title: undefined },
        { ...workOrderMock, title: null },
    ])("Checks invalid order $title", (order) => {
        expect(isValidWorkOrder(order)).toBe(false);

    })
}) 