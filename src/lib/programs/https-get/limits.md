- **The end is a guess,** as in the HTTP program. Nothing compares what arrives with `Content-Length`, so a cut answer can go unnoticed. The TLS page has [an example that notices](/protocols/tls#certificate).
- **No time limit.** A server that stops answering leaves the program waiting.
- **Chunks are not joined,** and compressed pages would not be readable. The program does not ask for them.
- **One request for each connection.** The handshake costs time, so real clients keep the channel open.

For real programs, `fetch()` does all of this.
