---
title: "Turning One Long Article into Four Platform Versions with Talos in 1 Minute 23 Seconds"
description: "One link, four platform specs: an 8-page Xiaohongshu carousel, an 800-word Zhihu answer, a 150-character WeChat intro, and a 60-second video script, all built from the same set of facts."
canonical: https://taloswork.ai/en/blog/content-repurposing-four-channels
language: en
last_updated: 2026-11-10
date_published: 2026-11-10
category: "自媒体"
---

# Turning One Long Article into Four Platform Versions with Talos in 1 Minute 23 Seconds

## Background

Content distribution is routine operations work. Once an article is published, the same material still has to go through Xiaohongshu, Zhihu, WeChat, and short video, and every channel needs a different length, structure, and tone. Done by hand, that means reading the source once, writing four versions, then going back to check every fact, which easily takes an afternoon.

The part that gets overlooked is factual consistency. Compress the same material four times and by the fourth version it has drifted, with numbers quietly changed along the way.

This run handed one Zhihu article (how indie developers can promote a product at low cost) to Talos and got four versions in a single round. From sending the instruction to the file landing on disk: 1 minute 23 seconds.

## Challenge

Two technical issues.

The first is that the source may not be readable. Zhihu blocks anonymous access to long articles and returns HTTP 403 on a direct fetch. Guessing content from the headline is not acceptable. In this run the anonymous read failed first, and the body only came through after opening the same address in the browser.

The second is that the four versions must not drift. The source lays out five steps: state the value in one sentence, prepare basic materials, pick two or three main channels, publish consistently, and collect promotion material from user feedback, plus a suggestion of one or two posts per week. Those are the original author's recommendations and have to survive intact; they cannot become verified growth results.

There is one acceptance criterion: all four versions present, each matching its platform spec, all sharing the same core facts.

## Method

### Step 1: Put the source and the four platform specs into one instruction

The instruction sent in this run was a single block:

```text
You are a content distribution assistant. Open https://zhuanlan.zhihu.com/p/2035775214584321271 and read the whole article.

Then write one version per platform, following each platform's rules:

1. Xiaohongshu carousel: 8 pages, one headline plus two or three sentences of body per page, page one is the hook, the last page is the takeaway, no links.
2. Zhihu answer: under 800 words, conclusion first, then three steps, tone of a peer.
3. WeChat intro: 150 characters, say what this piece covers and why it is worth reading.
4. Short video script: 60 seconds, the first 5 seconds must grab attention, three body segments, one call to action at the end.

All four versions must keep the source's core facts. Do not invent new data. Save as one-source-four-versions.md in the current session directory.
```

Four groups of constraints, each solving one problem:

- **Read the whole article** forces it to get the body before writing, instead of inventing content from the headline.
- **8 pages, under 800 words, 150 characters, 60 seconds** are the four delivery specs, one per platform, with no room for interpretation.
- **Conclusion first, then three steps** and **three body segments** control structure, so each version can be published as is.
- **Keep the core facts, do not invent data** sets the factual boundary; the filename and location at the end means the output lands without a second move.

![01 The distribution instruction in the session: one link plus four platform specs](assets/images/blog/content-repurposing-four-channels/01.webp)

### Step 2: Confirm the source was actually read

The anonymous fetch returned 403. Opening the same address in the browser brought the body in.

One easy confusion here: a page refusing access does not mean the article was retrieved. If the browser cannot open it either, the correct move is to fix access or supply text you have the right to use, not to assemble a rewrite from a headline.

### Step 3: Receive the Markdown deliverable

The output is one file, one-source-four-versions.md, 4.5 KB, containing all four versions. Plain Markdown, editable in any editor and pasteable straight into each platform's editor.

No images were requested and nothing was posted, so the deliverable is the four text versions themselves, without a laid-out Xiaohongshu carousel and without anything published on your behalf.

![02 Delivery card: four-platform content pack, one-source-four-versions.md](assets/images/blog/content-repurposing-four-channels/02.webp)

### Step 4: Check structure and facts version by version

Each version needs a different review:

| Version | Structure delivered | Check before publishing |
| --- | --- | --- |
| Xiaohongshu carousel | 8 pages, headline and body on each, hook first and takeaway last | Whether each page fits the actual layout; whether any link slipped into the images |
| Zhihu answer | Conclusion first, then three steps | Whether the three steps cover the source's main line; whether the framing fits that question |
| WeChat intro | One paragraph on the topic and why it matters | Whether it flows into the article body; whether the length meets the publishing requirement |
| Short video script | Opening, three body segments, one closing call to action | Read it aloud to confirm actual duration, and whether the first 5 seconds hold attention |

To be precise: 150 characters and 60 seconds are targets from the instruction. This run did not independently count characters or time a recording. Count and read aloud before publishing, and treat them as targets rather than verified results. Anything about numbers, tool capabilities, or expected reach also needs to be checked against the source line by line.

## Results

One Markdown file with all four versions: an 8-page Xiaohongshu carousel, a Zhihu answer under 800 words, a 150-character WeChat intro, and a 60-second video script. From sending the instruction to the file appearing: 1 minute 23 seconds.

The rewrite kept the source's five-step promotion outline and kept A9 as the tool example the original used. Claims the source did not support were not upgraded into verified data. The reminder to obtain consent before quoting real user reviews is an execution note added by the rewrite, not a statistic from the original.

## Business impact

This flow suits turning existing material into first drafts for several channels, so an operator starts with versions that share one source and then reviews each one.

Product updates can become social posts; a long tutorial can become a Q&A plus a video script; a public report can yield intros at several lengths. Whether it is reusable depends on how reliable the source facts are and whether you hold the rights to use them.

The instruction and output structure work as a template. When you swap the article, re-check access, target platform specs, and source facts together, and do not assume every run will hit its length or duration targets.

## FAQ

### The page will not open. Can the rewrite still continue?

Open it once normally in the browser first; if it still cannot be read, supply the text or passages you have the right to use. Without the body, guessing from a headline is not an option, and that matters more than speed.

### Where do the numbers in the rewrite come from?

Every figure and method in this run comes from the Zhihu article that was read, such as picking two or three main channels and posting one or two items per week. Those are the original author's suggestions, not growth results validated by this case.

### Can the output be published directly?

It works as a first draft, but facts, platform rules, and permissions still need your review. The character count of the WeChat intro and the actual duration of the script were not independently verified here and must be checked before publishing.

### Can this be applied to other topics?

Yes: replace the article URL and the platform specs. If the source involves professional judgment, sensitive information, or licensed quotations, arrange a human review separately.
