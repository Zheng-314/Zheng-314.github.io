---
title: "Reviewing a Xiaohongshu Account with Talos: 12 Posts into One Table and a Report in 21 Minutes"
description: "All 12 published posts pulled into a single table of views, likes, saves, and comments, with the comment section read for real quotes, ending in an HTML report you can act on."
canonical: https://taloswork.ai/en/blog/xiaohongshu-account-review
language: en
last_updated: 2026-11-10
date_published: 2026-11-10
category: "自媒体"
---

# Reviewing a Xiaohongshu Account with Talos: 12 Posts into One Table and a Report in 21 Minutes

## Background

An account review comes down to putting what you published on one table: which posts were seen, which were ignored, and what the comments are actually saying. Operators usually copy it by hand, and a dozen numbers can eat an afternoon.

The numbers also live in two places. The notes manager in the creator console shows views, likes, saves, and comments, but it renders only 10 rows at first, so the two posts from September are not on that list and have to be opened from the profile. Comments are collapsed by default: a post with 73 of them shows about a dozen.

What an AI can take over is the middle: reading numbers off the page, putting them into fields, copying comments verbatim, and writing the conclusion to a file. Which post did well and what to write next stays a human call.

This run set out to sweep all 12 posts of one account and produce a review that can be acted on directly.

## Challenge

The technical difficulty is inconsistent sources of truth. The same set of numbers is spread across the list, the detail pages, and the comment section, and missing one spot breaks the whole table.

What the reader cares about is whether the numbers reconcile. One digit off between the list and a detail page and the table is worthless.

The acceptance criteria were fixed: all 12 posts on the table, missing fields written as "not retrieved" rather than estimated, and every comment quoted word for word.

## Method

### Step 1: Write the job as a single prompt

```text
I want to review my Xiaohongshu account.

Open https://www.xiaohongshu.com. If it asks for a login, hand control to me once, then carry on after I sign in.
Read the page slowly, finish one post before opening the next.

Go to my profile and go through the last 30 posts, recording each post's title, publish time, format (image or video), views, likes, saves, and comments. Take the 5 posts with the most comments and read the first 20 comments on each, noting what people are asking and complaining about.

Then write a review report:
1. The 3 best and 3 worst posts, saying what differs: topic, headline style, publish time, format.
2. Three voices that repeat in the comments, each with one direct quote.
3. What to write next: 5 topics, each with a headline.
4. Three specific changes, each pointing at one of the posts above. No "post more quality content" type advice.

Where data cannot be retrieved, write "not retrieved". Do not estimate.
Give me the review as an HTML file in the current session directory.
```

Four phrases shaped what followed:

- **Finish one post before opening the next**: the site rate-limits, and opening pages back to back returns blank ones. Going slowly finishes in one pass.
- **Write "not retrieved" when data is missing**: this single line sets the credibility of the report, and every number afterwards traces back to a page.
- **Top 5 by comments, first 20 comments**: the scope is bounded, so it does not spend half the run inside a post with seventy-odd comments.
- **Deliver an HTML file**: the output format is fixed from the start, which removes later layout work and prints straight to PDF.

![01 The review prompt in the session, with the Xiaohongshu profile it opened](assets/images/blog/xiaohongshu-account-review/01.webp)

### Step 2: What happens on screen

1. Start a new session, paste the prompt, and send it. No attachment needed.
2. It opens a browser to the Xiaohongshu home page. When the site asks for a login, the panel hands control back to you: scan the code once, click back, and it continues without a new instruction.
3. After login it goes to the notes manager in the creator console. That screen carries the four numbers, views, likes, saves, comments, and it is the primary source for the table.
4. The list holds only 10 rows, so the two September posts are picked up from the profile cards, opened one by one.
5. For each detail page it reads the body and the four interaction numbers, then copies comment quotes verbatim.

Three blockers came up, all resolved within the session:

- A detail page sometimes returned garbled text or monitoring placeholders; closing the tab and reopening fixed it.
- Screenshots occasionally timed out, and a retry went through.
- Comments are collapsed by default, so a post with 73 comments showed about a dozen; the rest could not be read, and the report notes the actual count.

### Step 3: Where the result is and how to take it

The output is an HTML file, <code>小红书复盘_Talos_2026-11-10.html</code>, saved to the session directory and openable or downloadable from the files panel.

It is a single file with styles inline, so it renders as a finished document in any browser with no external resources. For WeChat or archiving, print it to PDF. To reuse it next month, change the numbers and headings; the layout stays.

![02 The finished review document: account overview and data notes](assets/images/blog/xiaohongshu-account-review/02.webp)

### Step 4: Report structure

| Section | Contents |
| --- | --- |
| Data notes | Why it is 12 posts, where the four columns come from, which fields were not retrieved |
| Full table | Publish time, views, likes, saves, comments, engagement rate per post, with view bars |
| Both ends | Best three and worst three, broken into topic, headline, timing, format, one line of conclusion each |
| Comparison | Comment counts for the two September posts against the ten from October |
| Comments | Three voices, each with a direct quote and its source |
| Next post | 5 topics, each with a headline and a reason |
| Three changes | Each pointing at a specific post, naming the line or cover to change |
| Gaps | Data not retrieved, and why |

## Results

One HTML review: a 12-row table, 7 judgment cards, 3 comment quotes, 5 topics, and 3 changes, enough to write the next post from.

The account had 12 published posts, not the 30 the prompt asked for, and the report states that up front. The console totals 92 comments, 84 of them on the two September posts; 23 quotes were actually read from the comment sections. Across the 10 readable posts, cumulative views came to 512, an average of 51 and a median of 35.

From the first screenshot to the finished report: 21 minutes. Copying the same numbers by hand would not reliably finish in an afternoon.

## Business impact

What this does is settle what has already been published before you decide what to write next: a table whose numbers reconcile, plus a few sentences in the audience's own words, instead of impressions.

When it helps: once an account passes a dozen posts and you start doubting the topics; when explaining to a boss or a client why a post did not take off; when you want to reuse the same structure next month on a different account.

The flow can be saved as a scenario. Change the entry URL for a new account or platform and the same report comes out at the same standard. The more often you run it, the faster your judgment gets, and it stops depending on how you feel that day.

## FAQ

### How long does a run take?

About half an hour end to end. The data run itself is 21 minutes, from the first screenshot to the finished report; the login handover is manual and the time spent scanning the code is not counted.

### Where do views and interactions come from, and what do they mean?

Views, likes, saves, and comments come from the notes manager in the creator console; comment quotes come from each post's detail page. The two September posts were not on the first page of the list, so their views were not retrieved, and the report says so rather than estimating. Every number is a snapshot at collection time and will change later.

### Can this move to another account or platform?

Yes. Replace the entry URL and the field names; the structure stays: full table, both ends, comment quotes, topics and changes. Douyin and WeChat backends follow the same skeleton.

### What if the comments cannot all be read?

With the collapsed view only about a dozen are visible, so the report notes the number actually read and states the total. For more, ask explicitly in the prompt to expand every comment section, at the cost of a slower run.
