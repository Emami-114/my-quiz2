# SC-200-Fallstudien

Das Thema **SC-200 Neu** verwendet [src/sc-200-new.json](src/sc-200-new.json) und [src/sc200-case-studies.json](src/sc200-case-studies.json). Das bisherige Thema **SC-200** behält seinen eigenen Fragenkatalog. Die Fallstudien Contoso, Litware und Adatum umfassen die Fragen 1–8, 9–18 und 19–29. Die Einträge 4 und 5 sind vorläufige Platzhalter.

- `id` ist die Nummer der Fallstudie im Quiz.
- `from` und `to` sind die erste und letzte Frage einschließlich, jeweils nach der Original-ID in [src/sc-200-new.json](src/sc-200-new.json). Für eine einzelne Frage sind beide Werte gleich. Die Bereiche dürfen sich nicht überschneiden.
- In `de` und `en` steht der jeweilige Text. Für Absätze im JSON `\n\n` verwenden. Eine Sprache genügt. Bleiben beide Felder leer, zeigt das Quiz einen Platzhalter.
- Bei Hotspots enthält `optionGroups` die Buchstaben pro Auswahlfeld, z. B. `["ABC", "DEF"]`. Bilder mit `imageRole` gleich `solution` erscheinen erst nach der Auswertung. Bei `order-list` zählt die Reihenfolge der ausgewählten Schritte.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Live Demo[https://emami-114.github.io/my-quiz2/]
