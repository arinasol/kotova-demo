
import { describe, it, expect } from "vitest";
import { hasShiftConflict } from "../utils/shiftUtils";

describe("hasShiftConflict", () => {
  const existingShifts = [
    {
      id: "shift-001",
      employeeId: 1,
      date: "2026-12-02",
      startTime: "08:00",
      endTime: "12:00",
      customerName: "Matti Virtanen",
      address: "Mannerheimintie 12, Helsinki",
      description: "Ylläpitosiivous",
      customerPhone: "+358 40 123 4567",
      customerEmail: "matti@example.com",
      area: 85,
      hasPets: false,
      pets: [],
    },
  ];

  const newShift = {
    id: "shift-new",
    employeeId: null,
    date: "2026-12-02",
    startTime: "09:00",
    endTime: "13:00",
    customerName: "Liisa Nieminen",
    address: "Aleksanterinkatu 8, Helsinki",
    description: "Ikkunoiden pesu",
    customerPhone: "+358 40 234 5678",
    customerEmail: "liisa@example.com",
    area: 65,
    hasPets: true,
    pets: ["Kissa"],
  };

  it("detects overlapping shifts for the same employee", () => {
    expect(
      hasShiftConflict(existingShifts, 1, newShift)
    ).toBe(true);
  });

  it("allows shifts that start when another shift ends", () => {
    const shift = {
      ...newShift,
      startTime: "12:00",
      endTime: "16:00",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(false);
  });

  it("allows overlapping times for different employees", () => {
    expect(
      hasShiftConflict(existingShifts, 2, newShift)
    ).toBe(false);
  });

  it("allows shifts on different dates", () => {
    const shift = {
      ...newShift,
      date: "2026-12-03",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(false);
  });

  it("detects identical time intervals", () => {
    const shift = {
      ...newShift,
      startTime: "08:00",
      endTime: "12:00",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(true);
  });

  it("ignores the shift being updated", () => {
    const shift = { ...existingShifts[0] };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(false);
  });

  it("allows an unassigned shift", () => {
    expect(
      hasShiftConflict(existingShifts, null, newShift)
    ).toBe(false);
  });

  it("detects a shift completely inside another shift", () => {
    const shift = {
      ...newShift,
      startTime: "09:00",
      endTime: "11:00",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(true);
  });

  it("detects a shift that contains another shift", () => {
    const shift = {
      ...newShift,
      startTime: "07:00",
      endTime: "13:00",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(true);
  });

  it("allows shifts that end when another shift starts", () => {
    const shift = {
      ...newShift,
      startTime: "06:00",
      endTime: "08:00",
    };

    expect(
      hasShiftConflict(existingShifts, 1, shift)
    ).toBe(false);
  });
});
