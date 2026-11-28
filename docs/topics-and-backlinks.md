**Design and Implementation Reference**

Status: Proposed — not yet implemented  
Project: Jon’s Log (`jonlo.xyz`)  
Stack: Astro + Keystatic + Markdoc + GitHub Pages

---

## 1. Overview

Jon’s Log is a personal journal containing Essays, Notes, and Crumbs. Its existing architecture primarily organises entries by format and publication date.

The proposed enhancement introduces two complementary ways to discover relationships across the archive:

1. **Topics** — broad, personally curated intellectual territories that organise writing around recurring interests and questions.
    
2. **Backlinks** — automatically generated references showing where one entry has been linked from another.
    

Together, they allow readers to explore the journal chronologically, thematically, and associatively.

The goal is to enrich navigation and intellectual coherence without turning Jon’s Log into a conventional knowledge-management interface.

### Guiding principle

**Preserve the simplicity of the journal while allowing connections to emerge naturally through writing.**

Not every entry needs a topic, a backlink, or a developed argument.

---

## 2. Information Architecture

### Proposed structure

**Journal —** `**/**`

- Existing chronological journal.
    
- Preserve All / Essays / Notes / Crumbs format tabs.
    
- Continue to support existing Tags.
    
- Retain current entry presentation and visual language.
    

**Topics —** `**/topics/**`

- A separate, curated thematic index.
    
- Provides a different way to explore the same entries.
    
- Topic pages contain introductions and linked entries.
    
- No independent publishing format is introduced.
    

**Topic detail —** `**/topics/[slug]/**`

- A dedicated page for one intellectual territory.
    
- Displays its editorial description and associated entries.
    
- Can optionally feature selected entries.
    

**Individual entries —** `**/entries/[slug]/**`

- Continue to function as independent published works.
    
- Can link to external references and internal entries.
    
- May display associated Topics and automatically discovered backlinks.
    

### Navigation

Preferred direction: separate Topics from the existing journal rather than adding a new Topics filter above the format tabs.

Possible main navigation:

- Site identity: **Jon’s Log** → Journal homepage
    
- Topics
    
- Now
    
- About
    

An explicit Entries link may be retained if removing it weakens wayfinding.

Do not add a top-level Connections or Backlinks page initially.

### Why separate Topics?

Topics and formats represent independent dimensions:

- **Format:** How is the thought expressed?
    
- **Topic:** What larger inquiry does it belong to?
    
- **Connection:** How does it relate to another piece of writing?
    

A Note can belong to multiple Topics, while its format remains unchanged.

The separate Topics section also avoids adding another prominent filter row to an already carefully designed journal interface.

---

## 3. Topics — Editorial Philosophy

Topics should represent **personal intellectual territories**, rather than generic content categories.

They should communicate something meaningful about the author's interests even when visitors do not read the individual entries.

Each Topic should therefore be treated as an authored editorial object with its own identity and description.

### Example directions

These are exploratory titles, not a final taxonomy.

|Topic|Scope|
|---|---|
|Ways of Seeing & Hearing|Music, visual art, perception, aesthetics, and experiences that resist description|
|The Nature of Things|Buddhist philosophy, ontology, identity, emptiness, and existence|
|Systems We Live In|Technology, interfaces, design, institutions, and systems thinking|
|Living With Others|Relationships, social norms, ethics, gender, and collective life|
|Words & Meaning|Poetry, literature, language, interpretation, and the limitations of expression|

Prefer evocative, personally meaningful titles paired with precise descriptions.

Avoid making titles so abstract that their subjects become impossible to understand.

### Topic assignment principles

- Begin with approximately 4–5 broad Topics.
    
- Topics are not mutually exclusive.
    
- Allow an entry to belong to multiple Topics.
    
- Prefer 1–2 Topics per entry as an editorial guideline, not a hard technical limit.
    
- Topic assignment is optional.
    
- Not every subject mentioned in an entry warrants Topic membership.
    
- Avoid creating a new Topic for every emerging interest.
    
- Topics can evolve or be renamed while retaining stable IDs.
    

A Topic should represent a substantial relationship with an entry, rather than a passing reference.

### Topics versus Tags

Retain the existing Tags system as a more granular classification layer.

**Topics**

- Broad and curated.
    
- Small in number.
    
- Have authored descriptions.
    
- Provide major navigation destinations.
    
- Can accommodate several related subjects.
    

**Tags**

- Specific subjects, themes, or references.
    
- Potentially numerous.
    
- Useful for precise classification and filtering.
    
- Do not require dedicated editorial introductions.
    

Example:

- Format: Note
    
- Topics: Ways of Seeing & Hearing; The Nature of Things
    
- Tags: Rothko, drone metal, apophasis, Buddhism
    

The existing `concepts` field in the Astro content schema currently holds stable Tag IDs. Retain this behaviour for compatibility rather than repurposing it as the new Topics field.

---

## 4. Topics Index Design

The `/topics/` page should function as an intellectual map of the author's interests.

### Recommended presentation

Each Topic displays:

- Topic title
    
- Short authored description
    
- Optional secondary subject descriptors
    
- Optional entry count
    
- Link to its dedicated Topic page
    

Use the existing typography, spacing, paper treatment, and understated interaction patterns of Jon’s Log.

Prefer a simple vertical editorial index over a dense tag cloud, dashboard, or graph.

### Design intent

The page should be interesting and readable as a standalone expression of the author's intellectual interests.

It should not merely be a list of database filters.

Avoid unnecessary icons, decorative cards, and excessive metadata.

---

## 5. Individual Topic Pages

Route: `/topics/[slug]/`

### Proposed content hierarchy

1. Topic title
    
2. Short descriptive subtitle
    
3. Optional authored introduction
    
4. Optional featured entry or small featured selection
    
5. Related entries from all formats
    

### Example

**The Nature of Things**

_Identity, existence, emptiness, and the relationships between things._

What makes something what it is? I've encountered different approaches to this question through Buddhist philosophy, phenomenology, and object-oriented ontology. I'm particularly interested in where these traditions overlap and where their assumptions diverge.

**Entries**

- Note — From Rothko to the Diamond Sutra
    
- Essay — On the Self
    
- Crumb — On Naming Things
    

The latter two entry titles are illustrative placeholders.

### Behaviour

- Retrieve associated published entries automatically.
    
- Permit Essays, Notes, and Crumbs within the same Topic.
    
- Use chronological ordering by default.
    
- Allow an optional manually selected featured entry.
    
- Do not require complex subcategories or reading stages.
    
- Avoid duplicating the complete journal filtering UI.
    
- Exclude drafts and unpublished entries.
    

The introduction is authored and editable, not automatically generated from assigned Tags.

A Topic can become a living intellectual introduction that develops as the author's thinking changes.

### Relationship to Volumes

The Volumes book project demonstrates how a collection can acquire meaning through intentional organisation.

Borrow its editorial approach, but avoid reproducing its rigid Volume → Stage → Book hierarchy.

Jon’s Log should support more fluid, overlapping relationships.

---

## 6. Backlinks — Purpose and Behaviour

Backlinks reveal incoming links between entries.

For example:

- Note A contains an internal link to Note B.
    
- The site automatically detects that Note A references Note B.
    
- Note B displays Note A under a **Linked from** section.
    

Backlinks are directional relationships derived from explicit internal links.

They should not be generated from shared Tags, overlapping Topics, textual similarity, or AI-inferred conceptual relationships.

### Example: Rothko Note

One Note documents a rabbit hole involving:

- Sunn O))) and Mark Rothko
    
- Robert Macfarlane
    
- Apophasis
    
- The Diamond Sutra
    
- The Gifts of Reading
    
- Room to Read and a Hong Kong connection
    

This entire discovery can remain one self-contained Note.

There is no need to divide the encounter into multiple entries merely to create backlinks.

Initially, the Note may have:

- One or two associated Topics.
    
- External source references.
    
- No incoming backlinks.
    

Later, another Essay about language and the self might link to the Rothko Note.

The Rothko Note would then automatically display the later Essay under **Linked from**.

### Editorial principles

- Backlinks should emerge through actual writing.
    
- Do not require every entry to have backlinks.
    
- Do not create reciprocal links purely for symmetry.
    
- Do not fragment naturally cohesive Notes to create artificial connections.
    
- Hide the backlink section when there are no incoming links.
    
- A self-contained entry remains valuable without connections.
    

### Backlinks versus related entries

These are different mechanisms.

**Backlinks**

- Automatically discovered.
    
- Represent actual incoming internal links.
    
- Require no reciprocal manual editing.
    

**Related entries**

- Manually curated, if introduced later.
    
- Represent relationships selected by the author.
    
- May be relevant even without a direct inline link.
    

Implement backlinks first. Introduce curated related entries only if a clear editorial need emerges.

---

## 7. Entry-Level UI

Preserve the current article structure and typography.

Potential optional metadata near the end of an entry:

### Topics

A small set of links to the entry's associated Topic pages.

### References

External works explicitly cited or encountered during the writing.

These can remain as ordinary inline links or, optionally, appear in a compact references section.

### Linked from

An automatically generated list of other published entries that link to the current entry.

Suggested minimal presentation:

**Linked from**

NOTE — On Language and the Self  
ESSAY — The Limits of Meaning

Only render this section when incoming links exist.

### Design considerations

- Keep metadata visually subordinate to the actual writing.
    
- Avoid large cards or dashboard-style panels.
    
- Reuse existing labels, rules, text treatments, and spacing.
    
- Display compact entry titles and optional format labels.
    
- Avoid repeating links already adequately represented nearby.
    
- Preserve mobile readability.
    
- No graph visualisation is required.
    

---

## 8. Content Model — Astro + Keystatic

### Existing architecture

The project already uses:

- `src/content/entries/*.mdoc`
    
- `src/content/tags/*.json`
    
- `src/content.config.ts`
    
- `keystatic.config.ts`
    

Existing entries have:

- A stable slug
    
- Format (`essay`, `note`, `crumb`)
    
- Publication date
    
- Published/draft status
    
- `concepts` containing Tag IDs
    
- Markdoc body content
    

These structures should remain compatible.

### New Topics collection

Suggested location:

`src/content/topics/[slug].json`

Suggested fields:

|Field|Type|Purpose|
|---|---|---|
|`name`|String|Public Topic title|
|`description`|String|Short public description|
|`introduction`|Rich text, optional|Longer authored contextual introduction|
|`order`|Number|Manual ordering in Topics index|
|`featuredEntry`|Entry reference, optional|Highlighted entry|

The Topic slug should be a stable identifier.

Display titles should be editable independently of stable IDs.

### Entry schema extension

Add:

`topics: string[]`

Each value references a valid Topic ID.

Keep the existing `concepts: string[]` field for Tags.

Do not use Tags to automatically infer Topic membership initially.

### Keystatic editing

The editor should support:

- Creating and editing Topics.
    
- Selecting multiple existing Topics for an entry.
    
- Removing Topic assignments.
    
- Editing Topic descriptions and introductions.
    
- Selecting optional featured entries.
    
- Validating Topic references.
    

Prefer a native Keystatic relationship picker or an appropriate existing selection component.

Avoid requiring manual JSON or frontmatter editing for routine editorial work.

---

## 9. Automatic Backlink Generation

Use Astro's static build process.

No additional database or client-side service is required.

### Proposed algorithm

1. Load all published entries using Astro content collections.
    
2. Read and parse the Markdoc content of each entry.
    
3. Identify explicit links targeting other Jon’s Log entry URLs.
    
4. Resolve those URLs to stable entry IDs.
    
5. Construct a directed mapping of source → target entries.
    
6. Reverse the mapping to calculate incoming backlinks.
    
7. Supply backlinks to individual article pages.
    
8. Recalculate automatically on the next site build.
    

Example relationship:

Entry A links to Entry B.

Generated reverse index:

- Entry B: incoming links from Entry A.
    

### Important implementation details

- Parse actual Markdoc links rather than relying solely on regular expressions over raw source.
    
- Support relative and same-origin absolute URLs.
    
- Normalise trailing slashes, fragments, and query strings before matching.
    
- Resolve links using stable entry IDs.
    
- Exclude self-links.
    
- Deduplicate multiple links from the same entry.
    
- Exclude drafts and unpublished entries.
    
- Handle deleted and renamed entries.
    
- Avoid treating links to external websites as backlinks.
    
- Do not rely on literal title matching.
    
- Validate internal entry links and report unresolved targets where practical.
    

Use the existing Astro/Markdoc rendering and content infrastructure where possible.

Backlink generation should work at build time and require no JavaScript in the visitor's browser.

### Initial display

For an entry with incoming links, display a compact list under **Linked from**.

For entries without incoming links, render nothing.

If backlinks become numerous, consider limiting the visible list and offering an expansion mechanism later.

### Testing

Include tests for:

- A → B produces a backlink on B.
    
- Multiple links from A → B produce one backlink.
    
- A → A does not produce a backlink.
    
- Draft entries do not appear.
    
- External URLs are ignored.
    
- Relative links are resolved correctly.
    
- Missing entry links are handled safely.
    
- Backlinks update when a source link is removed.
    

---

## 10. Discovery Trails and Intellectual Connections

A central use case is an entry documenting a wandering discovery.

Example:

**From Rothko to the Diamond Sutra**

The writer encounters a Sunn O))) album featuring Rothko's art, discovers Robert Macfarlane's liner notes, follows references to his literary work, and notices connections to apophasis and Buddhist philosophy.

A separate path leads from Macfarlane's writing to Jennie Orchard, _The Gifts of Reading_, and Room to Read.

This demonstrates three types of relationship:

**Referential**

- An established relationship between people, books, artworks, or sources.
    

**Associative**

- An interpretation or conceptual connection made by the writer.
    

**Exploratory**

- The sequence through which one discovery led to another.
    

The system should accommodate all three.

Do not assume that every associative relationship is an objective equivalence. For instance, apophasis and Buddhist emptiness can be meaningfully compared without being treated as identical concepts.

### Publishing approach

- A complete discovery trail can remain a single Note.
    
- Crumbs can preserve smaller observations when useful.
    
- Essays can develop arguments arising from earlier encounters.
    
- Inline links can establish relationships between these entries later.
    
- External references can document the original sources.
    

Do not introduce a fourth publishing format called Encounters at this stage.

The existing Essays / Notes / Crumbs system is sufficiently flexible.

---

## 11. Interaction With Existing Journal

The journal remains the primary chronological record.

Do not change the core functionality of:

- All
    
- Essays
    
- Notes
    
- Crumbs
    

The format filters should remain distinct from Topics.

Do not add a permanent Topics filter above the format tabs in the first implementation.

Topic navigation should be accessible through the separate Topics index and through optional Topic links on entry pages.

Existing Tag filters and URLs should remain functional.

Maintain the site's established visual identity and avoid major layout restructuring.

---

## 12. Implementation Phases

### Phase 1 — Topics foundation

- Define the Topics content collection.
    
- Extend the entry schema with optional Topic references.
    
- Integrate Topic management into Keystatic.
    
- Implement `/topics/`.
    
- Implement `/topics/[slug]/`.
    
- Add optional Topic links to individual entry pages.
    
- Preserve existing Tags, filters, and URLs.
    

### Phase 2 — Internal links and backlinks

- Confirm reliable internal entry linking in the Markdoc editor.
    
- Implement a build-time link parser.
    
- Generate the reverse backlink index.
    
- Display **Linked from** on article pages.
    
- Add broken-link validation and tests.
    
- Ensure the static GitHub Pages build remains compatible.
    

### Phase 3 — Editorial refinements

After enough genuine content exists:

- Add or refine curated Topic introductions.
    
- Support optional featured entries.
    
- Review Topic overlap and naming.
    
- Consider optional curated related entries.
    
- Refine compact display and mobile navigation.
    

### Deferred features

Do not implement initially:

- Interactive knowledge graphs.
    
- AI-generated semantic connections.
    
- Automatically generated Topics.
    
- Nested Topic hierarchies.
    
- Topic-specific reading stages.
    
- A separate Encounters format.
    
- A dedicated Backlinks navigation page.
    
- Complex multi-dimensional filtering interfaces.
    

These may be reconsidered only if actual publishing and reading behaviours justify them.

---

## 13. Success Criteria

The implementation is successful when:

- A visitor can browse the chronological journal exactly as before.
    
- A visitor can separately explore a small number of personally curated Topics.
    
- A Topic provides meaningful context even before an entry is opened.
    
- An entry can belong to multiple Topics without duplication of source content.
    
- An entry can exist without any Topic assignment.
    
- Existing Tag functionality remains intact.
    
- Writing an internal link automatically creates a backlink on the destination entry.
    
- No backlink interface appears when there are no incoming links.
    
- Authors do not need to manually maintain reciprocal relationships.
    
- The system remains static, maintainable, and compatible with Astro + Keystatic.
    
- The resulting interface retains the restrained editorial character of Jon’s Log.
    

---

## 14. Open Design Decisions

These should be resolved during design exploration rather than assumed during implementation.

**Topic names**

- Final number and titles of the initial Topics.
    
- Balance between evocative language and immediate clarity.
    

**Main navigation**

- Whether to retain Entries explicitly.
    
- Placement of Topics relative to Now and About.
    

**Topic page layout**

- How much introductory text appears.
    
- Whether entries are grouped or displayed chronologically.
    
- Whether featured entries are needed from the start.
    

**Entry metadata**

- Placement of Topic links.
    
- Whether external references need a dedicated section.
    
- Whether backlink lists show formats and dates.
    

**Editorial workflow**

- Whether the editor provides a quick internal-link picker.
    
- Whether the author wants manual related-entry curation eventually.
    

---

## 15. Final Design Principles

1. **Journal preserves chronology.** It records what has been written and when.
    
2. **Topics communicate intellectual interests.** They identify recurring questions and territories of thought.
    
3. **Backlinks reveal relationships.** They document how entries refer to one another over time.
    
4. **Connections remain intentional.** Do not automatically equate similarity with relevance.
    
5. **Each entry remains independent.** Writing does not need to belong to a larger structure to justify publication.
    
6. **Cluttered encounters are welcome.** Discoveries, tangents, contradictions, and unfinished observations are valid material.
    
7. **The interface remains restrained.** Additional structure should increase discoverability without overwhelming the writing.
    
8. **Complexity should grow from actual content.** Avoid introducing organisational features before they serve a clear purpose.
    

### Long-term direction

Jon’s Log may gradually develop from a chronological personal journal into a personal commonplace book with digital-garden characteristics.

Its value lies partly in preserving the things the author thinks, and partly in documenting the unexpected encounters that lead to those thoughts.

**Topics provide a view of recurring interests; backlinks reveal how those interests intersect and develop over time.**

Neither should constrain the freedom to publish an isolated observation, an unfinished question, or a self-contained piece of writing.