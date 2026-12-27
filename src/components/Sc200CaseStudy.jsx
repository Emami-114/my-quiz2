import caseStudies from "../sc200-case-studies.json";

export default function Sc200CaseStudy({ questionId, lang }) {
  const study = caseStudies.find(({ from, to }) => questionId >= from && questionId <= to);
  if (!study) return null;

  const german = lang === "de";
  const textLang = study[lang]?.trim() ? lang : german ? "en" : "de";
  const text = study[textLang]?.trim();
  const range = study.from === study.to
    ? `${german ? "Frage" : "Question"} ${study.from}`
    : `${german ? "Fragen" : "Questions"} ${study.from}–${study.to}`;

  return (
    <details
      key={study.id}
      className="mb-5 rounded-xl border border-blue-400/30 bg-blue-950/30"
      onKeyDown={(event) => {
        // Keep native disclosure and scrolling keys out of the quiz shortcuts.
        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
      }}
    >
      <summary className="cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-blue-200 hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-blue-400">
        {german ? "Fallstudie" : "Case study"} {study.id}
        <span className="ml-2 text-xs font-normal text-slate-300">{range}</span>
      </summary>
      <div
        lang={text ? textLang : lang}
        tabIndex={text ? 0 : undefined}
        className="max-h-[45vh] overflow-y-auto whitespace-pre-wrap break-words border-t border-blue-400/20 px-4 py-3 text-sm leading-relaxed text-slate-200 focus-visible:outline-blue-400"
      >
        {text || (german
          ? "Der Text dieser Fallstudie wird noch ergänzt."
          : "This case study will be added later.")}
      </div>
    </details>
  );
}
