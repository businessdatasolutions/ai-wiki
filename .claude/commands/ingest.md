---
description: Ingest one or more sources into the wiki, pause once for approval, then lint, commit and push
argument-hint: "<url | youtube link | file path | raw/ file> [more sources ...] [notes]"
disable-model-invocation: true
---

The user invoked `/ingest` with one or more sources, possibly with notes on how to treat them:

$ARGUMENTS

`CLAUDE.md` is the authority on how to ingest: §Acquire, §Process and §Verifying sources before ingest. Follow it as written. This command adds only the batch handling, one approval pause, and the commit and push. If no source was given, ask for one and stop.

## 1. Prepare

1. Run `git status --short` and `git branch --show-current`. Remember which files were already modified or untracked: they are **not part of this ingest**, unless the user named one as a source. If the branch is not `main`, stop and ask.
2. Run `git fetch origin`. If the working tree has no modified tracked files and the remote is ahead, run `git pull --rebase` now, so the ingest starts from the current wiki.
3. Run the lints from step 4 once and keep the output as the baseline.
4. List the sources you recognised. Search `wiki/sources/` and `raw/` for each one (URL, video ID, DOI or title). Skip a source that already has a wiki page and say so. A source that is only in `raw/` goes straight to Process.

## 2. Acquire, read, then pause

1. Acquire each source into `raw/` and run the pre-flight checks. If a source fails a check, set it aside, continue with the others, and report it at the pause.
2. Read each source and run the neighbour-source scan. Run qmd lookups one at a time.
3. **Pause.** Write nothing in `wiki/` yet. Show the user, for the whole batch in one message:
   - per source: its identity, what was actually read, and the key takeaways
   - the pages you plan to create and update, and the proposed typed relationships
   - contradictions or supersessions with existing pages
   - sources skipped or set aside, and why
   - any modified file from step 1.1 that this ingest also needs to edit, with a question on how to handle it

   End by asking for approval to write, commit and push the batch to `main`, and say that the push publishes to the public site. Then end your turn.

Approval covers the rest of the run. If the user changes the plan, apply the change and continue. Pause again only if their answer leaves something open.

## 3. Write

Complete the Process steps in `CLAUDE.md` for every approved source, including the index bullets and one log entry for the batch. Update pages shared by several sources once.

## 4. Check

```bash
node scripts/lint-source-count.mjs
node scripts/lint-index-completeness.mjs
node scripts/lint-dangling-authors.mjs
node scripts/lint-confidence.mjs
```

Also run `scripts/lint-page.mjs` on every wiki page you touched. It reads JSON on stdin; a path passed as an argument exits silently and looks like a pass:

```bash
printf '{"tool_input":{"file_path":"%s"}}' "<page>" | node scripts/lint-page.mjs
```

Fix every finding this ingest introduced. Report findings that were already in the baseline, but leave them alone. If a new finding cannot be fixed, stop before the commit and explain it.

## 5. Commit and push

1. Stage the files of this ingest **by name**. Never use `git add -A`, `git add .` or `git commit -a`. Include the raw markdown, manifests and published stills. Never force-add a gitignored file.
2. Check `git diff --cached --stat` against the list of files you touched. Nothing from step 1.1 may be in it, except what the user approved.
3. Make one commit for the batch. Subject: `ingest: <sources, short> (<n> sources)`. Body: what was added, which pages changed, and anything partial or set aside. End with the session's attribution line.
4. Run `git push origin main`. If it is rejected because the remote moved:
   - Run `git pull --rebase`. If uncommitted files from step 1.1 block it, stop and ask; do not stash or discard them.
   - On a conflict that needs a judgment about content, stop and ask. In `index.md` and `log.md`, keep both sides' entries.
   - Run step 4 again, because the other side's sources can change `source_count`. Commit any fixes, then push.
   - Never force-push.

## 6. Finish

1. Refresh the search index as described in `CLAUDE.md` §Re-embedding after writes.
2. Report the commit hash, whether the push succeeded, the new source pages as links, and anything skipped, partial or left unresolved. A push starts the site build; do not say the site is live unless you checked the deploy run.
