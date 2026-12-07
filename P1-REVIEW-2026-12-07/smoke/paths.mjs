// Read-only source locations. HOUSIE is the owner's checkout (release/1.17.10 merge 649ec9b). The others are throw-away shallow clones made by this review at the exact release heads (see 03-SMOKE-RESULTS.md).
export const HOUSIE = process.env.HOUSIE || "C:/ct/bld-housie1179";
const R = process.env.REPOS || "C:/Users/Dell/AppData/Local/Temp/claude/s/023858688401/scratchpad/r";
export const BINGO = `${R}/corporate-bingo`, LUCKY = `${R}/corporate-luckydraw`, CONSOLE = `${R}/corporate-console`, MNP = process.env.MNP_DIR || `${R}/moneypenny`, ITS = `${R}/itservices-site`, HOME = `${R}/corporate-home`;
export const OWNER_PACKS = [[100, 2399, 34], [250, 3499, 51], [500, 4699, 67], [750, 5899, 84], [1000, 7099, 101], [2500, 11799, 169], [5000, 17699, 253], [10000, 29499, 421]];
