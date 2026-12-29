A program that accepts any certificate is encrypted, but it may be talking to an impostor. The site badssl.com has addresses that are wrong on purpose:

| Command                                    | Error                          | Why                                          |
| ------------------------------------------ | ------------------------------ | -------------------------------------------- |
| `node https_get.mjs expired.badssl.com`    | `CERT_HAS_EXPIRED`             | The last valid day is over                   |
| `node https_get.mjs wrong.host.badssl.com` | `ERR_TLS_CERT_ALTNAME_INVALID` | The certificate is for another name          |
| `node https_get.mjs untrusted-root.badssl.com` | `SELF_SIGNED_CERT_IN_CHAIN` | The chain ends in a root that nobody trusts  |

If you get `ECONNRESET` instead, try again: that site sometimes drops connections.

You will find advice to set `rejectUnauthorized: false` to make these errors go away. It does, because it turns the check off. Then anybody on the way can answer in place of the site.
