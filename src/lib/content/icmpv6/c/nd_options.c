#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define ND_OPTION_UNIT 8

/* Checks that the options fill the space exactly. Discard the message if they do not. */
static bool nd_options_valid(const uint8_t *options, size_t length)
{
	while (length > 0) {
		if (length < ND_OPTION_UNIT)
			return false;

		size_t size = (size_t)options[1] * ND_OPTION_UNIT;
		if (size == 0 || size > length)
			return false;

		options += size;
		length -= size;
	}
	return true;
}

/* Returns the first option of a type, or NULL. Call it only on options that are valid. */
static const uint8_t *nd_find_option(const uint8_t *options, size_t length, uint8_t type)
{
	while (length > 0) {
		if (options[0] == type)
			return options;

		size_t size = (size_t)options[1] * ND_OPTION_UNIT;
		options += size;
		length -= size;
	}
	return NULL;
}
