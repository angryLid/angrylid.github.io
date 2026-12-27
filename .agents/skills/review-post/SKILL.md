---
name: review-post
description: Review a bilingual 习作 under content/ — proofread the Chinese source for unclear phrasing, logical gaps, and grammar errors, then check the English speech script against it. This skill should be used only when BOTH hold: the user asks for revision suggestions (e.g. "给出修改意见") AND the post's frontmatter `tags` contains "习作". It reports a change list for confirmation and never rewrites whole paragraphs.
agent_created: true
---

# Review Post

Review a bilingual 习作 in `content/` — Chinese source first, English speech script
after — and report findings without editing files until the user confirms each item.

## When to use

Both conditions must hold:

1. The user asks for revision suggestions, e.g. "给出修改意见".
2. The post's frontmatter `tags` contains `习作`:

   ```bash
   node .workbuddy/skills/review-post/scripts/find-tag.mjs 习作
   ```

   The script prints `true` or `false`. On `false`, stop — do not review anything.

## The author's workflow and expectations

The author writes the Chinese piece first, in their native language, to sort out their
own thinking. The English section is then produced from that Chinese source.

The English is not a written translation — it is a **dictated speech script**. The author
imagines telling the piece to foreign friends. So judge it as spoken English for that
audience: it must carry the same ideas as the Chinese, read naturally rather than
word-for-word, and stay in a fairly formal speech register. The Chinese is the source of
truth; the English must not drift from it.

## Workflow

### 1. Read the post

A 习作 is a short piece: Chinese first, English after. Read the whole file.

### 2. Review the Chinese

Flag only real defects — 表意不清 (ambiguous reference, missing antecedent, unresolvable
term), 逻辑不连贯 (a missing step, a conclusion that does not follow), and 语法错误
(broken syntax, wrong collocation, typos). Do not rewrite for style or rhythm.

### 3. Review the English

1. **Same thinking frame as the Chinese.** The bar is loose, but every Chinese sentence
   that should have an English rendering must have one — nothing may be dropped — and
   the English must never contradict the Chinese.

2. **Correct and idiomatic.** Fix spelling and grammar errors, and fix anything
   unidiomatic. English is the author's second foreign language, so expect invented
   expressions that no native speaker would ever use; those must be corrected.

3. **Fit for the audience.** The listeners are non-native English learners from varied
   cultural backgrounds. No slang; nothing that could offend across cultures; no
   over-long sentences; no British or American idioms or memes, which they may not get.

### 4. Report, then wait

Output a change list and stop. Do not edit the file in this pass.

Group findings into **中文** / **English** / **对齐与遗漏**. For each item give the line
number or quoted phrase, what is wrong, and the proposed replacement. Then wait for the
user's next instruction.
