#include <openssl/err.h>
#include <openssl/ssl.h>
#include <openssl/x509_vfy.h>
#include <openssl/x509v3.h>
#include <stdbool.h>
#include <stdio.h>

/* Connects and checks who answered. Returns NULL if anything is not right. */
static BIO *https_connect(SSL_CTX *context, const char *host, const char *port)
{
	SSL *tls = NULL;
	BIO *connection = BIO_new_ssl_connect(context);

	if (!connection)
		return NULL;
	BIO_get_ssl(connection, &tls);
	if (tls) /* accept *.example.com, but not w*.example.com or the old Common Name */
		X509_VERIFY_PARAM_set_hostflags(SSL_get0_param(tls), X509_CHECK_FLAG_NO_PARTIAL_WILDCARDS |
								       X509_CHECK_FLAG_NEVER_CHECK_SUBJECT);
	if (tls && SSL_set_tlsext_host_name(tls, host) == 1 && /* tell the server which site we want */
	    X509_VERIFY_PARAM_set1_host(SSL_get0_param(tls), host, 0) == 1 && /* the certificate must be for it */
	    BIO_set_conn_hostname(connection, host) == 1 && BIO_set_conn_port(connection, port) == 1 &&
	    BIO_do_connect(connection) == 1 && BIO_do_handshake(connection) == 1)
		return connection;

	BIO_free_all(connection);
	return NULL;
}

/* Prints the answer. Returns false if the connection was cut before the server said goodbye. */
static bool print_answer(BIO *connection)
{
	char buffer[4096];
	SSL *tls = NULL;
	int count;

	while ((count = BIO_read(connection, buffer, sizeof(buffer))) > 0)
		fwrite(buffer, 1, (size_t)count, stdout);
	BIO_get_ssl(connection, &tls);
	return SSL_get_error(tls, count) == SSL_ERROR_ZERO_RETURN; /* close_notify arrived */
}

int main(int argc, char **argv)
{
	const char *host = argc > 1 ? argv[1] : "example.com";
	const char *port = argc > 2 ? argv[2] : "443";
	SSL_CTX *context = SSL_CTX_new(TLS_client_method());
	BIO *connection = NULL;
	int status = 1;

	if (context && SSL_CTX_set_min_proto_version(context, TLS1_2_VERSION) == 1 &&
	    SSL_CTX_set_default_verify_paths(context) == 1) { /* the roots your system trusts */
		SSL_CTX_set_verify(context, SSL_VERIFY_PEER, NULL); /* off by default! */
		connection = https_connect(context, host, port);
	}
	if (connection &&
	    BIO_printf(connection, "GET / HTTP/1.1\r\nHost: %s\r\nConnection: close\r\n\r\n", host) > 0 &&
	    print_answer(connection))
		status = 0;
	else
		ERR_print_errors_fp(stderr);
	BIO_free_all(connection);
	SSL_CTX_free(context);
	return status;
}
