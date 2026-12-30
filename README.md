# Netlibrary

Internet protocols explained in plain language, based on the RFCs, with links to the exact section where a rule or a number needs it.
Built with SvelteKit and exported as a static site: plain files, with nothing running on the server.

Documented so far: Ethernet and ARP (layer 2), IPv4, IPv6, ICMP and ICMPv6 (layer 3), TCP and UDP (layer 4), DNS, DHCP, TLS and HTTP (layer 7).

The "Programs" section explains small, complete programs in C and JavaScript, step by step.

The site is in English, and each page has a Brazilian Portuguese version under `/pt-br`.

## Commands

Needs Node 22.18 or newer. Run `npm install` once before anything else.

| Command                              | What it does                                              |
| ------------------------------------ | --------------------------------------------------------- |
| `npm run dev`                        | Starts the site for local development                     |
| `npm run new -- <slug> <name> <layer>` | Creates a draft page, such as `igmp IGMP internet`      |
| `npm test`                           | Checks content rules, search and packet math, and runs the JavaScript examples (one needs the `openssl` command) |
| `npm run test:c`                     | Optional: checks the C examples and runs the programs on your machine (needs a C compiler and `openssl`) |
| `npm run check`                      | Checks types                                              |
| `npm run check:citations`            | Checks online that cited RFC sections and linked sections of Beej's Guide exist, and that the RFCs are current |
| `npm run translated -- <file>`       | Marks a Portuguese file as up to date with the English one |
| `npm run build`                      | Writes the static site to `build/`                        |

## Publishing

Every push to `master` runs the type check, the tests, the C examples, the programs and the build. If they all pass, GitHub Pages
publishes the result at [netlibrary.mad-cheski.net](https://netlibrary.mad-cheski.net). Pull requests run the same checks
without publishing. The steps are in `.github/workflows/site.yml`.

The build also writes `sitemap.xml`, with every published page in both languages, and `robots.txt`. New protocols and programs are added on their own.
A new page of another kind needs its address in `src/lib/content/sitemap.ts`. The tests fail if it is missing.

## Adding a protocol

1. Run `npm run new -- igmp IGMP internet`.
2. Fill in the files it creates in `src/lib/content/igmp/`:
   - `data.ts`: summary, header fields, code tables and references
   - `origin.md`, `concept.md` and one file for each topic, such as `packet.md`: the text
3. Add any new RFC to `src/lib/content/rfcs.ts`.
4. Translate it, as explained in "Translating" below.
5. Remove `draft: true` from `data.ts` and run `npm test`.

The list of protocols, side menu, search and home page find the folder on their own. While it is a draft, the page
shows up in `npm run dev` but not in the published site.

A protocol on a new layer also needs an entry in `layers.ts`, its id in `types.ts` and a color in `app.css`.

## Choosing the sections

Every page starts with "Origin" and "Concept" and ends with "References". The `outline` in `data.ts` sets what comes in between, so that each
section can explain one subject from start to end. See `src/lib/content/tcp/data.ts`:

```ts
outline: [
	'header', // the fields, from the data
	{ id: 'opening', title: 'Opening a connection' }, // the text in opening.md
	'codes' // the code tables, from the data
]
```

Text in `header.md` or `codes.md` goes below the fields or tables. The tests fail if a Markdown file is not in the outline.

## Adding code

Code goes right below what it explains, folded in an `Example`. Each language is a snippet, with blank lines around the Markdown. C comes first. Add
JavaScript only where it helps, such as with sockets or text:

    <Example title="Reading an exact number of bytes" beej={['sendrecv', 'sendall']}>
    {#snippet c()}

    ```c [tcp_socket.c] src=./c/tcp_socket.c
    ```

    {/snippet}
    {#snippet js()}

    ```js [tcp_socket.mjs] src=./js/tcp_socket.mjs
    ```

    {/snippet}
    </Example>

JavaScript follows the same pattern as C, in a `js/` folder: `name.mjs`, `name_test.mjs`, which imports it, and `name_test.out`. `npm test` runs them.

`beej` links to sections of [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) that explain the same calls. The sections are in
`src/lib/content/beej.ts`. List them in the `beej` field of `data.ts` too, so that they appear under "References".

### C

The C code is text for the reader. The site never compiles or runs it, and neither does `npm run build`.

The code goes in a `c/` folder.

| File          | Purpose                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| `name.c`      | The code being explained                                                |
| `name_test.c` | Starts with `#include "name.c"` and checks it with `assert`             |
| `name_test.out` | The exact output of the test, also shown on the page                  |

When you change an example, run `npm run test:c` on your machine. It compiles each one with warnings as errors, runs it under the address and undefined behavior sanitizers
and compares the output. A `.c` file with its own `main` that is not a test, such as `https_get.c`, is only compiled. It needs the
OpenSSL headers (`libssl-dev` on Debian and Ubuntu).

## Adding a program

The pages under "Programs" explain a complete program, one step at a time. They use only `SOCK_STREAM` and `SOCK_DGRAM` sockets, so that nobody needs administrator
rights. Use C when the standard library is enough, and JavaScript when it would need more, as TLS does.

Each program is a folder in `src/lib/programs/`, with these files:

- `data.ts`: summary, type of socket, protocols and the list of sections
- the program itself, such as `http_get.c`, and `session.txt`, which shows it in use
- one Markdown file for each section

A step shows lines of the real file, by number:

    ```c [http_get.c] src=./http_get.c#L26-L39
    ```

Together, the steps must show every line once, and the section "Run it" shows the whole file. When you change a program, update the line numbers. `npm test` says which
ones are wrong. Add a test that runs the program to `tests/programs.test.ts`.

## Translating

English is the original. The Portuguese text is in the same folder, and the tests fail if a published page has any text without a translation.

| English         | Portuguese                                                              |
| --------------- | ----------------------------------------------------------------------- |
| `opening.md`    | `opening.pt-br.md`, with the same code, citations and links             |
| `data.ts`       | `pt-br.json`, which pairs each English text with its translation        |
| `layers.ts`, `sockets.ts` | `src/lib/content/pt-br.json`                                  |
| Buttons, titles and labels | `src/lib/i18n/ui.pt-br.ts`. In a component: `t('Copy')`      |

Links to other pages start with `/pt-br`, as in `/pt-br/protocols/tcp#opening`. The part after `#` stays in English in both languages.

The first line of each `.pt-br.md` file says which version of the English text it translates. After you change `opening.md`, `npm test` reports that its
translation is out of date. Update `opening.pt-br.md`, then run `npm run translated -- src/lib/content/tcp/opening.pt-br.md`. To correct only the Portuguese, just edit it.

Code, titles of RFCs, and names that tools show, such as "Echo request", stay in English. A name in a code table is translated only if `pt-br.json` has it.

## Citing an RFC

In Markdown: `<Cite rfc={791} section="3.1" />`. In `data.ts`: `{ rfc: 791, section: '3.1' }`.

Every page has a `NestingDiagram`, which shows what the protocol is carried in. It calculates the
payload sizes from the headers. For protocols made of lines of text, such as HTTP/1.1, use `TextMessageDiagram`.

Diagrams that show something happening, such as `SequenceDiagram` and `WindowDiagram`, can be played step by step. The time for each step comes from its content, so there is nothing to set. Two diagrams are played only when asked to: `PathDiagram` with `packet`, if a packet travels along the links, and `EncapsulationDiagram` with `timeline`, if the parts follow each other in time.

Text in diagrams can link to a field or a table row, so that a reader can look up a number: `[Type 8](#code-echo-request)`, or `[state](#table-client-states)` for a whole table. The
build fails if the row does not exist.

An appendix is cited by its letter: `section="A.2"`.

Older RFCs have no link target for some sections. For those, add the page as well:
`<Cite rfc={1122} section="3.2.2" page={38} />`.

The reference list at the end names every RFC the page is based on. In the text, cite one only where the reader needs it, such as
for a limit or a rule. Fields, codes and diagrams always show their source. The tests fail if a field or code has no citation, or if a cited RFC is missing
from the reference list.
