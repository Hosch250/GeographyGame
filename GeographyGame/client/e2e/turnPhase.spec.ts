import { expect, test } from "@playwright/test";
import { turnPhase, type TurnFacts } from "../src/game/turnPhase";

// Plain unit tests: no page, no browser.

/** My turn in a continent game, tile in hand, nothing special going on. */
const base: TurnFacts = {
  finished: false,
  iWon: false,
  choosingGoal: false,
  myTurn: true,
  hasHand: true,
  routeComplete: false,
  canPutBack: false,
  seeding: false,
  mustDiscard: false,
  trip: false,
  hasOpenSlots: false,
  destination: false,
};

const phase = (facts: Partial<TurnFacts>) => turnPhase({ ...base, ...facts });

test.describe("turnPhase", () => {
  test("finished: who won", () => {
    expect(phase({ finished: true, iWon: true })).toBe("iWon");
    expect(phase({ finished: true, iWon: false })).toBe("otherWon");
  });

  test("finished comes before everything else", () => {
    expect(phase({ finished: true, choosingGoal: true, myTurn: false, mustDiscard: true })).toBe("otherWon");
  });

  test("choosing a goal, on my turn or not", () => {
    expect(phase({ choosingGoal: true })).toBe("choosingGoal");
    expect(phase({ choosingGoal: true, myTurn: false })).toBe("choosingGoal");
  });

  test("choosing a goal comes before a completed route", () => {
    expect(phase({ choosingGoal: true, hasHand: false, routeComplete: true })).toBe("choosingGoal");
  });

  test("route complete without the goal: only on my turn, before drawing", () => {
    expect(phase({ hasHand: false, routeComplete: true })).toBe("routeDoneGoalUnmet");
    expect(phase({ hasHand: true, routeComplete: true })).toBe("swap");
    expect(phase({ myTurn: false, hasHand: false, routeComplete: true })).toBe("othersTurn");
  });

  test("someone else's turn", () => {
    expect(phase({ myTurn: false })).toBe("othersTurn");
    expect(phase({ myTurn: false, hasHand: false, canPutBack: true })).toBe("othersTurn");
  });

  test("no tile in hand: put back, seed or draw", () => {
    expect(phase({ hasHand: false, canPutBack: true })).toBe("drawOrPutBack");
    expect(phase({ hasHand: false, seeding: true })).toBe("drawToSeed");
    expect(phase({ hasHand: false })).toBe("draw");
  });

  test("putting back comes before seeding", () => {
    expect(phase({ hasHand: false, canPutBack: true, seeding: true })).toBe("drawOrPutBack");
  });

  test("tile in hand while seeding", () => {
    expect(phase({ seeding: true })).toBe("placeSeed");
  });

  test("seeding comes before having to discard", () => {
    expect(phase({ seeding: true, mustDiscard: true })).toBe("placeSeed");
  });

  test("must discard, even in a trip game", () => {
    expect(phase({ mustDiscard: true })).toBe("mustDiscard");
    expect(phase({ mustDiscard: true, trip: true, hasOpenSlots: true })).toBe("mustDiscard");
  });

  test("trip games: an open slot or none", () => {
    expect(phase({ trip: true, hasOpenSlots: true })).toBe("tripPlace");
    expect(phase({ trip: true, hasOpenSlots: false })).toBe("tripNoSlot");
  });

  test("a trip comes before a destination", () => {
    expect(phase({ trip: true, hasOpenSlots: true, destination: true })).toBe("tripPlace");
  });

  test("destination and continent games", () => {
    expect(phase({ destination: true })).toBe("destinationPlace");
    expect(phase({})).toBe("swap");
  });
});
