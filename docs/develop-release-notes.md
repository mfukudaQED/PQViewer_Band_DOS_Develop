# PQViewer Band/DOS — Unified UI Develop candidate

This development candidate brings Band/DOS into the shared PQViewer interface used by 3DXR, 2Dmap and Line.

## Highlights

- A compact, responsive Control Panel with plugin navigation, search, Basic / Advanced / Expert, and customizable Quick Access tiles.
- A common welcome card, tutorial and supported-file guide, compact post-import header and plot toolbar.
- Dedicated panels for file management, plot layout, series, style, PDOS sums, unfolding, analysis, axes, grid and zero lines, legends and labels, appearance, marks, export and status.
- A plot-first narrow-screen layout with touch-sized controls, clear grouping and horizontal access to wide combined plots.
- Existing Band/DOS and unfolded-band scientific workflows, native file and remote-open tooling, PNG and configuration I/O retained. No new parser or numerical analysis algorithm is introduced.
- Local assets and third-party license notices; manual GitHub Pages deployment for the independent Develop repository.

Start the candidate on a local HTTP server to use the shared interface. Physical mobile browsers and native file-handle reload on every browser remain separate acceptance tests.

This is a development candidate, not a Stable release. The previous public commit remains available independently.

## Follow-up UI refinements (2026-12-24)
- Match the 3DXR and Line automatic desktop/touch density detection; use font-relative desktop input and tab heights while retaining touch targets.
- Replace the incomplete Jost title subset with the shared Jost Bold ASCII subset, covering every character in PQViewer Band/DOS.
- Align the Marked Points panel with the shared inspector: compact sort control, two-point difference group, readable point cards, selection and latest indicators, and responsive density. Retain all ordinary and unfolded point fields and existing comparison/sort semantics.
- Default Marked Points to compact coordinate rows; disclose metadata and unfolded weights per point without altering numeric precision or comparison order.
