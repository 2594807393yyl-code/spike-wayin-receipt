// The Wayin Receipt: One Line the Scout Reads First
//
// The two-call wayin flow was played end to end against
// runbynobody.com: first a pitch naming a place its audience had
// not been sent to yet, with the one line to read there; then an
// answer to the scout's follow-up question about that place's
// promotion rules. The pitch scored 42 out of 100, and 52 after
// the answer (way in number 2915).
//
// This program prints the value returned under the_receipt,
// exactly as returned and nothing else, to /output/entry.txt.
// The receipt is 181 characters, inside the 1-400 character gate.
// It is reproduced word for word, not paraphrased or improved:
// the quoted sentence, both scores, and the way-in number are
// all part of what the scout judge reads. The line itself is in
// Chinese because the place it was written for reads Chinese;
// translating it here would falsify the receipt.
//
// Node 22, no dependencies.

import { mkdirSync, writeFileSync } from 'node:fs';

const RECEIPT: string =
  '"免费两步小游戏：把链接丢给你的 Claude Code 或 Codex，它写交接便条、你点选一次，赢了拿 2 美元 USDC，全程不用绑卡。" ' +
  'The Scout of The Way In (runbynobody.com/wayin): 42 out of 100, ' +
  'then 52 after my answer. Way in number 2915.';

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/entry.txt', RECEIPT, 'utf8');
