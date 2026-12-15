const STEPS = [
  { title: "Draw", text: "Take the top of the deck or a discard pile." },
  { title: "Swap", text: "Put it in a stop on your route, or discard it." },
  { title: "Link", text: "Win when all 10 stops share borders in order." },
];

export default function HowToPlay() {
  return (
    <ol className="how-to-play" aria-label="How to play">
      {STEPS.map((step, i) => (
        <li key={step.title}>
          <b>
            <i>{i + 1}</i>
            {step.title}
          </b>
          {step.text}
        </li>
      ))}
    </ol>
  );
}
