import { expect, test } from "vitest";
import { toMachineId, type MachineId } from "./Machine";
import { toWorkOrderId, type WorkOrderId } from "./WorkOrder";

const checkIds = (id: WorkOrderId): string => {
    return id;
}

test("ids of different entities are not interchangeable", () => {
    const workOrderId = toWorkOrderId("123");
    checkIds(workOrderId);

    const rawString = "some string";
    //@ts-expect-error: raw string is not a work order id
    expect(checkIds(rawString)).toBe("some string")

    const machineId: MachineId = toMachineId("machine id");
    //@ts-expect-error: machine id is not a work order id
    expect(checkIds(machineId)).toBe("machine id")

})

