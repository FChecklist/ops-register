#!/bin/sh
# prints the address of the partner laptop: the cable link 192.168.50.2 when it answers, else its Tailscale address 100.75.23.44. Override with PARTNER=<ip>.
[ -n "$PARTNER" ] && { echo "$PARTNER"; exit 0; }
if ping -n 1 -w 1500 192.168.50.2 2>/dev/null | grep -q "bytes="; then echo 192.168.50.2; else echo 100.75.23.44; fi
