# Curriculum content lives in typed data files, not a database or CMS

Lessons, questions and simulation metadata are TypeScript modules under `src/data`, checked by tests (unique ids, valid chapter references, four distinct options, a coverage floor). We chose this over a CMS or database so that every content change is reviewed, versioned and cannot ship malformed; the cost is that teachers cannot edit content without a developer.

## Considered Options

A hosted CMS or admin UI was rejected for now: validation and review matter more than self-service while the content is still being written and corrected.
