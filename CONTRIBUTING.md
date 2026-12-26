# Contributing

For a lesson correction, include the course, day, original example, expected output and what you observed. For a layout bug, include your browser and screen width. Remove identifying information from screenshots. Never attach a progress backup or credentials.

Keep each pull request focused on one problem. Explain how you checked the change. Run the following command with Node.js 18 or newer.

```sh
node tests/check.cjs
```

The test runs the embedded script with a simulated storage layer. It checks lesson rendering, quiz structure, main view generation and progress isolation. It cannot verify visual layout or the accuracy of every explanation.

Before a release, try both narrow and desktop browser windows. Complete a lesson, reload, switch languages, export progress, then restore it in a fresh browser profile. Check that a wrong quiz answer can be revised.
