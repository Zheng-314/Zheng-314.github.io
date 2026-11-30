---
title: "Breaking Down Zhihu's Top Answers with Talos: 30 Answers into One Table, a 10,000-Word Analysis and 10 Topics"
description: "Open one question page, rank all 30 answers by upvotes into a table, dissect each one's opening, structure, evidence, and ending, then distill 8 reusable patterns and 10 topics that avoid the existing angles."
canonical: https://taloswork.ai/en/blog/zhihu-top-answers-breakdown
language: en
last_updated: 2026-11-10
date_published: 2026-11-10
category: "自媒体"
---

# Breaking Down Zhihu's Top Answers with Talos: 30 Answers into One Table, a 10,000-Word Analysis and 10 Topics

## Background

Reading what others have written before writing yourself is standard operations practice. On Zhihu, what you can see on a question page is usually just the first few answers: default ranking pushes recent and active ones up, while the highly upvoted ones sit scattered in the middle.

Which is why the claim "I read the top 20 answers" rarely holds: what was read is one screen of default ranking. To dissect a question, you first have to re-sort every answer by upvotes, and only then see who actually won it.

The goal here was specific: dissect the top 20 answers to one question, distill reusable patterns, and list 10 topics nobody has covered.

## Challenge

Three of them.

First, the page cannot be read in one go. Zhihu loads answers on scroll, so a full-page read gets only the first 5, and after a dozen scrolls the page stops with more content unloaded.

Second, the ranking. Default order is not upvote order, so the full set has to be collected before sorting. Otherwise "top 20" is fake.

Third, long answers arrive incomplete. Long bodies are truncated at 2,000 characters, and 3 answers hit that in this run.

The acceptance criteria: all 20 individually verifiable, each with its opening three sentences quoted verbatim, body structure, evidence type, closing call, and upvotes; at least 5 patterns; 10 topics.

## Method

### Step 1: Fix the sample definition in the prompt

The instruction actually sent:

```text
You are a content operations assistant. Open https://www.zhihu.com/question/662624052 and read the top 20 answers to this question, sorted by upvotes from high to low.

For each answer record: the opening three sentences verbatim, the body structure (how many paragraphs, what each does), what evidence is used (data, cases, personal experience), whether the ending has a call to action, and the upvote count.

Then do two things:
1. Sum up the writing patterns that repeat across these 20, at least 5, each saying when to use it.
2. List 10 topics I could write directly, each with one opening line and one core point, avoiding the angles these 20 already cover.

Save as answer-breakdown.md in the current session directory.
```

Six details decided what followed:

- **The link is fixed** so it cannot wander to a same-titled question.
- **Sorted by upvotes from high to low, then the top 20** pins both the ranking basis and the sample size. Say only "read the top 20" and it follows default page order, which produces the wrong list.
- **The opening three sentences verbatim** is what keeps quotes as quotes instead of paraphrase. Once a breakdown paraphrases, readers cannot check it against the original.
- **Five fields, each named once**: writing "how many paragraphs, what each does" for structure makes it describe the function of each paragraph, instead of "talked about promotion", which says nothing.
- **Avoid the angles these 20 already cover** turns de-duplication into a hard requirement. Without that line, eight of the ten topics collide with the sample.
- **Filename and location at the end** means the output lands without a second move.

![01 The breakdown prompt in the session, with the Zhihu question it opened](assets/images/blog/zhihu-top-answers-breakdown/01.webp)

### Step 2: What happens on screen

1. Start a new session and paste the whole prompt. The link stays in the text; no attachment needed.
2. It opens the page and reads it whole, getting only the first 5 answers. Zhihu loads on scroll and the full-page read stops after a dozen scrolls with content still missing.
3. It changes approach: probe the page structure, confirm each answer is its own container, then collect four fields per container (author, upvotes, body, publish time) and scroll to the bottom. 30 answers land in a table.
4. The upvote field reads as text like "upvotes 21", so non-digits are stripped before sorting. Collecting 30 rather than 20 is exactly for this: default order is not upvote order, and the true top 20 only exists after the full set is in.
5. After sorting it exports the top 20 bodies to a txt and reads through them, checking fields along the way.

Three blockers, recorded here:

- Long bodies truncated at 2,000 characters, hitting 3 answers. One tail was recovered from rendered page content, another needed its "four-week plan" section expanded separately; the last sentence of that one was never read and is marked "not retrieved" rather than invented.
- 12 answers run under 200 characters, some a single sentence. They are still recorded in the same fields, with the structure column reading "one sentence" instead of being padded into three paragraphs.
- The 20th place had 0 upvotes. That number changed the framing of the whole piece: it cannot be called a breakdown of viral answers, and the sample ceiling has to be stated up front, otherwise the eight patterns become misleading.

### Step 3: Where the result is and how to take it

The output is <code>answer-breakdown.md</code> in the session directory, about 10,000 words, plain Markdown, editable anywhere and pasteable straight into the Zhihu editor or a WeChat backend.

Two intermediates stay next to it: <code>top20.txt</code> holds the 20 bodies in full for checking any quote, and the collected csv and jsonl hold all 30 records with their raw fields, so a different basis (say, ranking by comments) can be re-sorted without another run.

![02 The finished breakdown: sample weight and per-answer analysis](assets/images/blog/zhihu-top-answers-breakdown/02.webp)

### Step 4: Document structure

| Section | Contents |
| --- | --- |
| Sample weight | Total answers, total upvotes, highest, median, stating up front whether the question is worth learning from |
| Per-answer analysis | One block per answer: opening three sentences, body structure, evidence, closing, dissection |
| Patterns | 8 repeating patterns, each with when to use it and where it fails |
| Topic list | 10 topics ready to write, each with an opening line and a core point |
| Priority | Which topics to write first, and on what basis |

## Results

A 10,000-word breakdown: 30 raw records, 20 per-answer analyses, 8 patterns, 10 topics.

The sample comes first: 30 answers in total, 81 upvotes across them, 21 for the top answer, 0 for the 20th, a median of 2.5 in the top 20. The question itself has 76 followers and 16,000 views, which is not a viral question. So what follows describes who wins inside this question and how, not a universal formula for viral answers.

A few findings that contradict intuition:

- Long and short answers here are two separate games. 12 answers run under 200 characters, mostly complaints, discouragement, "just take it slow", or a pasted link, and collected between 0 and 5 upvotes; 3 answers over 1,000 characters took 14, 10, and 7. The ceiling for long answers is not high either, but short answers barely collect anything.
- 8 answers end with a product name or link (a product screenshot, links to four projects) and no emotional appeal.
- The three leading long answers open almost identically: a judgment or a counterintuitive number in the first sentence, an explanation in the second. One of them opens with a product's impressions, gathered via Google, being 2.7 times higher on Bing, and the qualifier that Bing is simply larger, which stakes the whole piece's credibility on its first sentence.

The run took about 6 minutes 30 seconds and produced 7 files.

## Business impact

The value of a breakdown is not learning a few tricks. It is knowing the ceiling of the question you want to write about, and which angles others already used.

When it helps: before writing a high-search-volume question; when running a topic meeting and needing a sample on the table; when you suspect your own structure is off and want to compare against similar content.

The flow transfers to other questions and platforms. Change the URL and field names; the structure stays. Beyond Zhihu, Bilibili comments, WeChat comments, and Xiaohongshu posts break down with the same fields. Keep the raw table from a run and re-sort it on a different basis (comments, saves) without running again.

## FAQ

### Why collect 30 instead of 20?

Because default order is not upvote order. Reading only the first 20 gives you the page's order; collecting all 30 and sorting gives you the real top 20.

### The 20th answer has 0 upvotes. Is the breakdown still useful?

Yes, with different framing. With a low ceiling, what you can distill is who wins inside this question, not a viral formula. The report states this at the top so the patterns are not misread.

### What happens when a long answer is truncated?

Truncation hits at 2,000 characters and 3 answers were affected. Two were completed from rendered page content and an expanded collapsed section; one last sentence was never read and is marked "not retrieved" rather than guessed.

### How do you dissect a one-sentence answer?

Same fields, with the structure column reading "one sentence". Padding it into three paragraphs would be more misleading than leaving it blank.
