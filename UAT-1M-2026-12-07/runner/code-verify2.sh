#!/bin/sh
# second pass: install dev dependencies in the throw-away clones (so happy-dom/typescript exist) and re-run the three suites that failed only for missing packages. Appends to results/code-verify2.log
R="C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r"; OUT=/c/ct/ops-register/UAT-1M-2026-12-07/results/code-verify2.log; : > $OUT
for d in corporate-console corporate-bingo corporate-luckydraw; do echo "### $d install" >> $OUT; ( cd "$R/$d" && timeout 600 bun install >> $OUT 2>&1 ); echo "### $d install EXIT $?" >> $OUT; done
( cd "$R/corporate-console" && echo "### console-test2: bun test --isolate tests" >> $OUT && timeout 900 bun test --isolate tests >> $OUT 2>&1; echo "### console-test2 EXIT $?" >> $OUT )
( cd "$R/corporate-bingo" && echo "### bingo-test2" >> $OUT && timeout 900 bun test packages apps tools/control-worker >> $OUT 2>&1; echo "### bingo-test2 EXIT $?" >> $OUT )
( cd "$R/corporate-luckydraw" && echo "### luckydraw-test2" >> $OUT && timeout 900 bun test packages apps tools/control-worker >> $OUT 2>&1; echo "### luckydraw-test2 EXIT $?" >> $OUT )
echo "### ALL DONE" >> $OUT
