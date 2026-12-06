@echo off
rem wrangler without the proxy (everything here is localhost) and without colours
set HTTP_PROXY=
set HTTPS_PROXY=
set NO_COLOR=1
set WRANGLER_SEND_METRICS=false
call C:\work\g3\replica\tools\node_modules\.bin\wrangler.cmd %*
