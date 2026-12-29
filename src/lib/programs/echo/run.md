The server:

```c [echo_server.c] src=./echo_server.c
```

The client:

```c [echo_client.c] src=./echo_client.c
```

Compile both, and start the server:

```bash
cc -std=c17 -Wall -Wextra echo_server.c -o echo_server
cc -std=c17 -Wall -Wextra echo_client.c -o echo_client
./echo_server 7777
```

In another terminal, run the client. Without `printf`, it reads what you type, and Ctrl+D ends it:

```text src=./session_client.txt
```

Meanwhile, the server shows:

```text src=./session_server.txt
```

Some things to try:

- **Start a second client** while the first is connected. It connects, but gets no answer until the first one leaves. Why?
- **Stop the server** with Ctrl+C while a client is connected, and type another line.
- **Run `ss -tan`** in a third terminal and look for port 7777. You will see the [state](/protocols/tcp#codes) of each connection.
