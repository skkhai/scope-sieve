# Scope Sieve

Audit an agent’s changed files against a task brief and highlight unused permissions.

**Claude Code × Codex** · Offline · No dependencies · MIT

## Try it in a minute

Download [index.html](index.html) using GitHub’s **Download raw file** button and open the saved file in a modern browser. The example runs immediately. Replace the sample inputs, click **Analyze**, then use **Copy report** to bring the result back to your coding agent.

Paste one relative path per line from git diff --name-only BASE. Add untracked paths manually. End a rule in / for a subtree. Prefix ! to exclude. The last matching rule wins. Unused means no final match. This textual review cannot resolve symlinks or enforce access.

## Worked example

**Allowed paths and exceptions**

```text
src/cart/
!src/cart/generated/
tests/cart.ts
docs/
```

**Changed paths**

```text
src/cart/tax.ts
src/cart/generated/types.ts
package.json
tests/cart.ts
```

**Report**

```text
OK  src/cart/tax.ts
EXCLUDED  src/cart/generated/types.ts
OUTSIDE  package.json
OK  tests/cart.ts
UNUSED  docs/
```

## Privacy and development

All analysis runs in the tab. The page makes no network requests and uses no persistent storage. Review reports before sharing them because they can contain input data. Closing or reloading may discard your edits.

Run `node --test test.mjs` with Node.js 20+ to exercise the analysis function directly from the HTML. To contribute a regression case, add a small synthetic input and expected output fragment to the cases array.

Independent community project. No affiliation with Anthropic or OpenAI.
