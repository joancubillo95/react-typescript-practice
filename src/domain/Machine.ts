import type { Id } from "./Brand";

export type MachineId = Id<"MachineId">;
export interface Machine {
    readonly id: MachineId;
    name: string;
    location: string;
}

export const toMachineId = (id: string): MachineId => {
    return id as MachineId;
}