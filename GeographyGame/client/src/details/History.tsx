import { nationalDaySwap } from "../atlas/holidays/catalog";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Profile, Text } from "./types";

const sentence = (text: string) => (/[.!?)"”]$/.test(text) ? text : `${text}.`);

function RunIn({ label, text, facts }: { label: string; text: Text; facts: CountryFacts }) {
  return (
    <p className="pd-runin">
      <b>{label}.</b> {sentence(text.text.charAt(0).toUpperCase() + text.text.slice(1))}
      <SourceRef index={text.source} sources={facts.sources} />
    </p>
  );
}

/** Where the name comes from, when the country became one, and the day it celebrates. */
export function HistorySection({ code, facts, profile }: { code: string; facts: CountryFacts; profile: Profile }) {
  const { nameOrigin, independence, nationalHoliday } = profile;
  const swap = nationalHoliday ? nationalDaySwap(code, new Date().getFullYear()) : null;
  if (!nameOrigin && !independence && !nationalHoliday) {
    return null;
  }
  return (
    <section className="pd-sec">
      <h4>History</h4>
      {nameOrigin && <RunIn label="The name" text={nameOrigin} facts={facts} />}
      {independence && <RunIn label="Independence" text={independence} facts={facts} />}
      {nationalHoliday && <RunIn label="National day" text={nationalHoliday} facts={facts} />}
      {swap && (
        <p className="pd-runin">
          On the Holidays map, {facts.name} shows {swap.name}, {swap.date}, in its place: a day far more people there and abroad
          know.
        </p>
      )}
    </section>
  );
}
