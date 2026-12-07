#!/bin/sh
# Family 5: per-repo automated checks on the main laptop, read-only clones at the exact release heads (same code as the replica). Output: results/code-verify.log (+ one summary line per repo).
R="C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r"; OUT=/c/ct/ops-register/UAT-1M-2026-12-07/results/code-verify.log; : > $OUT
run() { name=$1; dir=$2; shift 2; echo "### $name: $*" >> $OUT; ( cd "$dir" && timeout 900 "$@" ) >> $OUT 2>&1; echo "### $name EXIT $?" >> $OUT; }
run home-test "$R/corporate-home" node tools/build.mjs
run home-tests "$R/corporate-home" node tests/run.mjs
run home-visible "$R/corporate-home" node tests/visible-games.mjs
run home-refund "$R/corporate-home" node tests/refund-words.mjs
run home-language "$R/corporate-home" node tests/language.mjs
run console-test "$R/corporate-console" bun test --isolate tests
run mnp-test "$R/moneypenny" node --test "test/*.test.js"
run mnp-scan "$R/moneypenny" node scripts/scan-words.js
run bingo-test "$R/corporate-bingo" bun test packages apps tools/control-worker
run luckydraw-test "$R/corporate-luckydraw" bun test packages apps tools/control-worker
run housie-test C:/ct/bld-housie1179 bun test packages apps tools/control-worker
"C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- ls "$R/itservices-site"/tests "$R/itservices-site"/test 2>/dev/null | head -3 >> $OUT
echo "### ALL DONE" >> $OUT
