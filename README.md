# Netlibrary

Internet protocols explained in plain language, with a link to the RFC section behind every statement.
Built with SvelteKit and exported as a static site: plain files, with nothing running on the server.

Documented so far: Ethernet and ARP (layer 2), IPv4, IPv6, ICMP and ICMPv6 (layer 3), TCP and UDP (layer 4), DNS, DHCP, TLS and HTTP (layer 7).

## Commands

Needs Node 22.18 or newer. Run `npm install` once before anything else.

| Command                              | What it does                                              |
| ------------------------------------ | --------------------------------------------------------- |
| `npm run dev`                        | Starts the site for local development                     |
| `npm run new -- <slug> <name> <layer>` | Creates a draft page, such as `igmp IGMP internet`      |
| `npm test`                           | Checks content rules, search and packet math             |
| `npm run test:c`                     | Optional: checks the C examples on your machine (needs a C compiler) |
| `npm run check`                      | Checks types                                              |
| `npm run check:citations`            | Checks online that cited RFC sections exist and are current |
| `npm run build`                      | Writes the static site to `build/`                        |

## Publishing

Every push to `master` runs the type check, the tests, the C examples and the build. If they all pass, GitHub Pages
publishes the result at [netlibrary.mad-cheski.net](https://netlibrary.mad-cheski.net). Pull requests run the same checks
without publishing. The steps are in `.github/workflows/site.yml`.

## Adding a protocol

1. Run `npm run new -- igmp IGMP internet`.
2. Fill in the files it creates in `src/lib/content/igmp/`:
   - `data.ts`: summary, header fields, code tables and references
   - `origin.md`, `concept.md`, `diagrams.md`, `technical.md`: the text
3. Add any new RFC to `src/lib/content/rfcs.ts`.
4. Remove `draft: true` from `data.ts` and run `npm test`.

The list of protocols, side menu, search and home page find the folder on their own. While it is a draft, the page
shows up in `npm run dev` but not in the published site.

A protocol on a new layer also needs an entry in `layers.ts`, its id in `types.ts` and a color in `app.css`.

## Adding C code

The C code is text for the reader. The site never compiles or runs it, and neither does `npm run build`.

Create `c.md` next to the other Markdown files and the page gains an "In C" section. The code itself goes in a `c/`
folder, and `c.md` shows the file by name:

    ```c [ipv4.c] src=./c/ipv4.c
    ```

| File          | Purpose                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| `name.c`      | The code being explained                                                |
| `name_test.c` | Starts with `#include "name.c"` and checks it with `assert`             |
| `name_test.out` | The exact output of the test, also shown on the page                  |

When you change an example, run `npm run test:c` on your machine. It compiles each one with warnings as errors, runs it under the address and undefined behavior sanitizers
and compares the output. A `.c` file with its own `main` that is not a test, such as `ping.c`, is only compiled. `https_get.c` needs the
OpenSSL headers (`libssl-dev` on Debian and Ubuntu).

## Citing an RFC

In Markdown: `<Cite rfc={791} section="3.1" />`. In `data.ts`: `{ rfc: 791, section: '3.1' }`.

Every page opens "How it works" with a `NestingDiagram`, which shows what the protocol is carried in. It calculates the
payload sizes from the headers. For protocols made of lines of text, such as HTTP/1.1, use `TextMessageDiagram`.

Text in diagrams can link to a field or a table row, so that a reader can look up a number: `[Type 8](#code-echo-request)`, or `[state](#table-client-states)` for a whole table. The
build fails if the row does not exist.

An appendix is cited by its letter: `section="A.2"`.

Older RFCs have no link target for some sections. For those, add the page as well:
`<Cite rfc={1122} section="3.2.2" page={38} />`.

The tests fail if a section, field or code has no citation, or if the reference list differs from what the page cites.
