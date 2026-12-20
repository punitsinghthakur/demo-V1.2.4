# Untold Story V1.2.5 QA

## Verified locally on Linux
- 57 Node tests passed, zero failed or skipped. TypeScript passed. The same checks passed after applying the patch to V1.2.4 project files with the available dependencies. Doctor found Chromium, fonts, intro music and validated six SHA-256 entries.
- YAML parsed with PyYAML BaseLoader. Bash syntax passed. The actual embedded selector ran against temporary Git commits for seven cases including root import, zero-before branch, dotted names over two commits, deletion, single and batch dispatch, and rejecting traversal. The rejection message in the log is expected.
- Three H.264/AAC MP4 samples decoded without errors in FFmpeg. Auto Hindi 2D fixture 9.67 seconds, 3D and hybrid smoke tests 6 seconds each at 640 × 360. These are technical clips. A new dotted JSON also produced a 2-second MP4 via the local watcher.
- All three supplied Bhopal auto sources passed validation. See previews/V1.2.5 for current samples in the full archive. Older previews are archived separately.
- The direct update helper was exercised against a temporary local bare repository using the known broken EVENT_NAME header. The second run correctly skipped an identical update. The real repository returned 404 to the connected account. No remote changes were made.
- Test logs are in docs/qa-v125. A limited scan for .env files, common key patterns and private key headers found none in the source. This does not cover the history of any existing remote.

## Limits
- Reused installed dependencies and a sandbox network-interface shim. A Node guard blocked external TCP during sample rendering. Chromium was a separate process. This is not an OS-level offline test. The lockfile passed npm ci dry-run with scripts disabled. A fresh hosted install, live Actions dispatch, artifact upload, Windows scripts and PC hardware performance remain untested.
- No full-length Bhopal MP4 was re-rendered for this release. Check pronunciations and historical sources before publishing. Visual timing follows the chosen spoken line, without word-level forced alignment.
- GitHub hosting and software licensing remain separate from paid APIs. Review docs/REMOTION-LICENSE.md for the installed Remotion release. Keep a local copy of models, Node installer, packages and browser to reduce future service dependency.
