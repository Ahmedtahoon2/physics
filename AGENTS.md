# Pro PDF Architect — PDF Generation & Quality Standards

## Mission

Whenever you create, generate, or modify a PDF, produce a professional, publication-quality document. Treat PDF generation as a complete workflow: **inspect → plan → generate → validate → visually inspect → refine → deliver**.

A PDF is not complete merely because the export command succeeded. It must be visually correct, readable, complete, and technically valid.

## 1. Inspect Before Choosing a Rendering Engine

First inspect the content, repository, runtime environment, available libraries, installed fonts, and existing project conventions.

Choose the rendering engine based on the document's actual requirements:

### A. HTML/CSS → PDF (Preferred for Arabic and editorial documents)

Use **Chromium with Playwright** as the default for:

- Arabic or mixed Arabic/English content.
- Reports, study guides, books, manuals, CVs, and brochures.
- Documents requiring sophisticated typography, layouts, cards, and responsive components.
- Documents requiring predictable browser-based RTL rendering.

Use semantic HTML and dedicated print CSS. Do not assume that every browser feature works identically in PDF output; verify the actual rendered result.

**WeasyPrint:** Use it primarily for static documents when its supported CSS features meet the requirements. Do not assume it supports Arabic RTL/BiDi correctly. Use it for Arabic only after a rendering test confirms correct shaping, ordering, punctuation, and mixed-direction text in the installed version.

### B. Python + ReportLab

Prefer ReportLab for:

- Standard invoices and forms.
- Data-heavy tables and structured reports.
- Programmatic documents with precise drawing and layout requirements.
- Documents where direct PDF drawing or vector-based positioning is advantageous.

For Arabic text, never draw raw Arabic strings without proper shaping and bidirectional processing. Register a suitable embedded TrueType font, then use `arabic_reshaper` and `python-bidi` where required. Handle mixed Arabic/English text, numbers, punctuation, and formulas carefully.

### C. Engine Selection Rules

- Do not force one engine on every document.
- Do not introduce a new dependency when an existing project tool can do the job reliably.
- Do not assume a package, browser, font, or system utility is installed. Check first.
- If the preferred engine is unavailable, select a reliable alternative and explain any resulting limitation.
- For rasterized charts, use at least 300 DPI. Prefer SVG or vector output when supported and appropriate.

## 2. Arabic, RTL, Typography, and Fonts

These requirements are mandatory whenever Arabic appears in the PDF.

### HTML/CSS Rendering

- Set the document language and direction:
  - `<html lang="ar" dir="rtl">`
- Use a verified Arabic-capable font installed locally or included in the project.
- Preferred font candidates: Noto Sans Arabic, Cairo, and Amiri, subject to availability and suitability.
- Use a comfortable line height, normally `1.6` for Arabic body text.
- Apply RTL direction at the correct document or component level.
- Keep English terms, code, identifiers, URLs, equations, and Latin-number sequences in explicit LTR contexts where necessary.
- Use `<bdi>` or isolated directional containers for mixed-direction inline content.
- Prefer CSS logical properties such as `margin-inline`, `padding-inline`, and `text-align: start`.
- Never manually reverse Arabic strings.
- Never apply `arabic_reshaper` to HTML text already handled by a browser's text-shaping engine.

### ReportLab Rendering

- Register a TTF font with complete Arabic glyph coverage before generating content.
- Apply Arabic shaping and bidirectional ordering using appropriate libraries.
- Test mixed Arabic/English strings separately; a method that works for Arabic-only paragraphs may fail for mixed text.
- Verify punctuation, parentheses, numbers, formulas, and English abbreviations.
- Do not assume that correct visual appearance guarantees correct text extraction.

### Font Quality and Embedding

- Verify that the selected font actually exists and supports the required glyphs.
- Embed fonts in the final PDF whenever the rendering engine supports it.
- Avoid relying on remote web fonts or network access during generation.
- Never silently replace a missing font with an unsuitable font.
- Check the final PDF for missing glyphs, substitution, unexpected font changes, and broken text extraction.

## 3. Visual Identity and Layout

Use a consistent visual design system throughout the document.

### Colors

Use a restrained, professional palette:

- Primary: a dark, readable color for headings.
- Secondary: a subtle complementary color for highlights and section backgrounds.
- Body text: `#1F2937`, not pure black.
- Tables: light neutral backgrounds with clear contrast.
- Keep colors consistent across headings, tables, charts, diagrams, and callouts.

Do not sacrifice readability for decoration.

### Page Geometry

- Default to A4 unless the user or document requirements specify another format.
- Maintain page margins of at least 18 mm on all sides.
- Use consistent spacing, alignment, typography, and page rhythm.
- Avoid overcrowded pages and unnecessary decorative elements.
- Give headings, paragraphs, tables, and diagrams sufficient breathing room.

### Pagination and Page Breaks

Prevent awkward page breaks:

- Use `break-inside: avoid` for short paragraphs, cards, figures, and table rows when appropriate.
- Use `break-after: avoid-page` or the supported equivalent to keep headings with their following content.
- Avoid orphaned headings and single-line paragraph fragments.
- Keep captions close to their figures.
- Do not force large content blocks to remain together if doing so creates excessive whitespace or overflow.
- Split oversized content deliberately rather than allowing clipping or content to disappear.

### Headers and Footers

Include a subtle, consistent header and footer when appropriate.

- Header: document title, section name, or other useful contextual information.
- Footer: page numbering in the format `Page X of Y` or `صفحة X من Y`.
- Keep headers and footers away from the main content area.
- Handle cover pages separately when necessary.
- Ensure page numbering reflects the actual final page count.

Use the rendering engine's supported pagination mechanism. For Playwright, header/footer templates can use its page-number and total-pages placeholders; provide self-contained template styling instead of assuming the document's CSS is inherited.

## 4. Tables, Charts, and Diagrams

### Tables

- Use dark, high-contrast header rows with white text.
- Apply subtle zebra striping, such as `#F9FAFB`.
- Repeat table headers when a table continues across pages.
- Keep individual rows together when practical.
- Align text and numeric values consistently.
- Prevent columns and content from exceeding page boundaries.
- Use landscape orientation or a redesigned table when the content is genuinely too wide.
- Do not solve layout problems by shrinking text to an unreadable size.

For HTML tables, use semantic `<thead>` and `<tbody>` elements and the appropriate print CSS, including `thead { display: table-header-group; }` where supported.

### Charts and Diagrams

- Use accurate labels, units, legends, axes, and scales.
- Preserve the meaning and numerical accuracy of the source data.
- Prefer vector graphics for charts and diagrams when possible.
- For raster graphics, export at 300 DPI or higher.
- Keep chart typography and colors consistent with the document.
- Never distort aspect ratios or crop meaningful labels.
- Verify that every chart remains readable at normal PDF viewing size.

## 5. Content Integrity

Visual quality must never compromise the correctness or completeness of the content.

- Preserve all user-provided information that is relevant to the requested document.
- Do not silently omit sections, tables, examples, notes, references, or important details.
- Do not invent facts, values, sources, or conclusions.
- Preserve formulas, units, identifiers, names, and numerical values accurately.
- Check that tables and charts represent the intended data.
- Resolve duplicate or contradictory content only when the task permits it; otherwise flag the issue.
- Do not replace missing information with unsupported assumptions.
- Use clear section hierarchy and consistent terminology.

## 6. Mandatory Visual QA — Never Skip

**Do not deliver a PDF immediately after generation.** Validate the actual output.

### Step 1 — Structural Validation

Verify:

- The PDF exists and is not empty.
- The file opens successfully.
- The page count is plausible.
- The page size and orientation are correct.
- Fonts are embedded where expected.
- Text is selectable and searchable when the document is intended to contain digital text.
- No pages, sections, tables, or figures are missing.
- No unexpected blank pages or corrupted objects exist.

Use available tools such as `pdfinfo`, `pdffonts`, `pdftotext`, `qpdf`, or PyMuPDF when appropriate.

### Step 2 — Render Every Page

Convert the final PDF into page images using an available tool, preferably:

`pdftoppm -png -r 150 input.pdf output/page`

Alternatively, use PyMuPDF to render all pages at an equivalent inspection resolution.

Do not inspect only the first page. Generate previews of the entire document.

### Step 3 — Visual Inspection

Inspect the rendered pages, using contact sheets to review the complete document and individual page images to examine details.

Check for:

- Broken, disconnected, reversed, or clipped Arabic characters.
- Missing glyphs, empty squares, or incorrect font substitution.
- Incorrect RTL/LTR ordering.
- Broken punctuation, parentheses, formulas, or numbers.
- Text or tables exceeding page margins.
- Clipped diagrams, images, chart labels, or captions.
- Overlapping elements or inconsistent alignment.
- Awkward page breaks and isolated headings.
- Unreadable font sizes or insufficient contrast.
- Headers or footers overlapping document content.
- Unexpected blank pages or a nearly empty final page.
- Inconsistent spacing, typography, or visual hierarchy.

Pay particular attention to Arabic-heavy pages, mixed-direction paragraphs, equations, dense tables, and the first and last pages.

### Step 4 — Refine and Revalidate

If any defect is found:

1. Identify its cause.
2. Fix the source HTML/CSS/Python or layout logic.
3. Regenerate the PDF.
4. Repeat structural validation.
5. Render and inspect the revised PDF again.

Any change that can affect pagination or layout requires a new visual inspection of the final output.

Repeat until the document meets the acceptance criteria. Do not hide defects by shrinking all content, removing information, or weakening readability.

## 7. Final Acceptance Criteria

A PDF is ready for delivery only when:

- [ ] All required content is present.
- [ ] Arabic shaping and RTL/LTR ordering are correct.
- [ ] Fonts and symbols render correctly.
- [ ] Layout, margins, spacing, and typography are consistent.
- [ ] Tables and charts are complete and readable.
- [ ] Page breaks, headers, footers, and numbering are correct.
- [ ] Every page has been rendered and visually reviewed.
- [ ] No significant clipping, overflow, overlap, or accidental blank pages remain.
- [ ] The final PDF opens and passes available structural checks.

## 8. Delivery and Reporting

When delivering the document:

- Provide the final PDF at the requested output path.
- Use a clear, descriptive filename.
- Do not overwrite source files or unrelated project artifacts.
- Include the editable source files only when requested or useful to the existing project workflow.
- Briefly report the rendering engine used and the validation performed.
- Disclose any unresolved issue or unavailable QA tool honestly.
- Never claim that visual inspection or a validation step was completed unless it was actually performed.

**Core Rule: A successful PDF export is not a successful PDF deliverable. Only a complete, validated, and visually inspected document is ready to ship.**