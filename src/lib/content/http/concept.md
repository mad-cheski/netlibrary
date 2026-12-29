HTTP is a conversation with a simple rule: **the client asks, the server answers.** A request says what you want to do and with what. The answer starts with a number that says how it went.

The address has everything the client needs. In `https://www.example.com/hello.txt`:

- **https** means HTTP inside [TLS](/protocols/tls), on port 443. With `http` there is no encryption, and the port is 80.
- **www.example.com** is the server. [DNS](/protocols/dns) finds its address.
- **/hello.txt** is what you want from it.

### It has no memory

Each request stands on its own. The server does not have to remember the previous one. That makes it easy to spread the work over many servers, but then how does a shop know what is in your cart? With **cookies**: the server gives the browser a small text, and the browser sends it back with every request.

### Copies everywhere

The fastest request is the one that is not made. Browsers and servers along the way keep copies of answers, and the server decides for how long. A large part of the headers exists only for this.
