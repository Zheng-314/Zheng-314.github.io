---
title: "Talos Product User Manual: From One-Sentence Requirements to Deliverable Outputs"
description: "A 33-page product user manual covering model selection, file reading/editing/submission, real page capture via browser, implementation in four scenarios including learning and e-commerce, and configuration of scheduled tasks and shared spaces."
canonical: https://taloswork.ai/en/blog/talos-user-manual
language: en
last_updated: 2026-11-06
date_published: 2026-11-04
category: "产品"
---

# Talos Product User Manual: From One-Sentence Requirements to Deliverable Outputs

# Talos Product Manual: From a One-Sentence Request to a Deliverable Final Product

## Project Background

Talos is quick to get started with, but the things that truly impact results only become apparent after extended use: when to switch models, how to deliver files without them being scattered everywhere, and how the browser can interact with real web pages on your behalf. Previously, this knowledge was scattered across update notes, case study articles, and customer service replies, forcing new users to piece it all together over a long time.

This manual consolidates that information, organized into three sections: capabilities, scenarios, and techniques. It first clarifies the boundaries and parameters of each capability, then explains how to use them in learning and e-commerce contexts, and finally provides actionable usage recommendations. The manual is 33 pages long. The following content unfolds page by page, omitting repeated interface screenshots.

## What is Talos

Talos is an out-of-the-box AI Agent. You submit a single-sentence request, and it independently researches information, reads files, operates the browser, and generates files, handling everything from work deliverables to personal creation.

Its difference from a chat box lies in the delivery phase. When a task ends, what you receive is a file that can be opened, forwarded, and further edited, located in the session's delivery files. All outputs from historical tasks are also there, centralized rather than scattered across different conversations. Files expand directly in the window, allowing you to copy, share, or click to view their content.

![Delivery File Portal: Files produced from historical sessions are gathered in one place](assets/images/blog/talos-user-manual/01.webp)

*Delivery File Portal: Files produced from historical sessions are gathered in one place*

In terms of models, Talos comes with 10 text models, 5 image models, and 5 video models built-in. It also supports connecting your own services, such as configuring your own API key or importing existing GPT or Claude subscription accounts.

## 1. Choosing the Right Model

Let's start with the four-tier classification of text models. For the same task, choosing the right tier can save considerable time and cost.

| Tier | Models | Suitable Tasks |
| --- | --- | --- |
| Flagship | gpt-6.1-sol, claude-opus-5.5, gemini-4-argon | Complex analysis, long documents, tasks requiring a single correct completion |
| Balanced | gpt-5.6-sol, gpt-5.6-terra, claude-sonnet-5.5 | Daily workhorses: writing files, performing analysis, editing code |
| Cost-Effective | deepseek-flash, gemini-3.8-flash, glm-5-3 | Batch cleaning, format conversion, field extraction |
| Lightest | gemini-3.5-flash-lite | One-sentence Q&A, typo correction, tagging and classification |

For image models, choose based on what you need. If unsure, use gpt-image-2.5-sunburst: 1K or 2K resolution, five quality levels, supports transparent backgrounds, up to 4 images at a time. If the sunburst effect isn't right, switch to gpt-image-2.5-flare; parameters are the same, style differs. gpt-image-2 is the previous generation: 1K or 2K, three quality levels, no transparency support, used for legacy requirement compatibility. For large formats, image editing, or maintaining character consistency, use Nano Banana 2, with a maximum of 4K. For batch composition trials and sketches, use Nano Banana 2 Lite, which has a fixed aspect ratio and no resolution adjustment.

For video models, all three Seedance 2.0 series produce 5 or 10-second clips, resolutions from 480p to 1080p, with aspect ratio determined by content. The Mini version maxes out at 720p. Veo 3.1 and Veo 3.1 Fast produce 4, 6, or 8-second clips at 720p or 1080p, with a fixed aspect ratio of 16:9 or 9:16.

Thinking level is the second dial, independent of model choice.

| Scenario | How to Adjust | Effect |
| --- | --- | --- |
| Renaming files, running commands, fact-checking | Turn down | Fast, saves tokens |
| Minor changes, writing tests | Medium | Balances quality and consumption |
| Multi-file refactoring, hard-to-debug errors, architectural decisions | Turn up | Thinks deeper, misses fewer details |

The manual points out three common misconceptions. First, thinking that switching models solves everything. Task completion depends on many factors; adjusting prompts, writing clear constraints, or providing an example before asking a question is often more effective than changing models. Second, repeatedly switching models within a long task. Switching resets the prompt cache, meaning the next turn must reprocess the entire conversation history at full cost, significantly increasing token usage and fees. If a switch is needed, do it in a new session or early in the conversation. Third, only using the most expensive model. The appropriate model offers better cost-performance and speed.

## 2. Reading, Editing, and Delivering Files

Supported formats cover the vast majority of daily delivery scenarios. What content can be read reveals the capability boundaries better than just listing format names.

| Type | Format | Readable Content |
| --- | --- | --- |
| Documents | PDF, Word, Markdown, txt | Full text, chapter structure, tables, headers & footers |
| Spreadsheets | Excel, CSV | Multiple worksheets, formula results, merged cells, row/column relationships |
| Presentations | PPT, PPTX | Title, body text, notes, chart data per slide |
| Images | PNG, JPG, Screenshots | Visual content, text within images, chart trends |
| Web Pages | Links, HTML | Body text, lists, tables |
| Code | Folders | Directory structure, call relationships, specific implementations |

When writing instructions as requests, the most common omissions are the output format and exception handling. The manual provides seven common instruction types, all directly modifiable for your work:

- Information Extraction, output as a table with page numbers annotated per row. E.g., Read a 68-page tender document to organize qualification conditions, scoring criteria, and deadlines.
- Version Comparison, list substantive changes item by item, mark clauses unfavorable to our side, and rank by impact level.
- Multi-document Summarization, merge 12 weekly reports into a monthly summary, categorize by project, and consolidate progress for the same project into one paragraph, removing duplicates.
- Anomaly Detection, check the sales sheet month by month, list months with a month-over-month fluctuation exceeding 30%, explain possible reasons (only stating possibilities, no definitive conclusions).
- Reading Specific Sections of Long Documents, organize three proposals into a comparison table by cost, timeline, and risk, annotating page numbers per row.
- Template-Based Filling, retain the cover page, headers, table borders, font, and font size; modify only two sections of the body text.
- Splitting by Dimension, split one table into 5 xlsx files by city, using the filename format "City_Details_Date".

Outputting multiple files at once is also possible, e.g., one docx report, one xlsx detail sheet, one pptx presentation, and one finalized PDF, uniformly named in the format "Project_Type_Date_v1".

## 3. Browser: Accessing the Real Internet

An agent's capability ceiling is determined not by the model's strength, but by how much real information it can obtain. Training data has a timeliness boundary, and user input suffers from expression loss. The browser enables the agent to enter real web pages directly: reading video subtitles, scraping community discussions, extracting structured page information. Information quality determines analysis and generation quality. After accessing the browser, the sequence becomes: collect first, then judge, then generate.

![Built-in Browser Panel: Talos operating web pages and collecting lists within the window](assets/images/blog/talos-user-manual/02.webp)

*Built-in Browser Panel: Talos operating web pages and collecting lists within the window*

It can do six things: open web pages inside the window without switching applications; read page body text, comment sections, product information, video subtitles; click, flip pages, expand collapsed content, handling lists that appear only after multiple interactions; hand control back to you when encountering logins or CAPTCHAs, then resume after you complete the login; organize tables, lists, and comments from pages into structured files in batches; download attachments, reports, images, and archive page screenshots.

Page structures vary significantly across sites. The actual fields retrievable depend on what is displayed on the page. Content requiring login needs you to log in first. After scraping a site once, Talos remembers its structure, making subsequent scrapes faster.

| Site Type | Retrievable Content | Typical Tasks |
| --- | --- | --- |
| E-commerce Platforms | Title, price, visible page sales volume, number of reviews, rating | Price band analysis, product selection reference, negative review categorization |
| Content Communities | Post body, comments, upvotes, publish time | Pain point mining, public opinion observation, topic selection |
| Video Platforms | Title, description, subtitles, comments | Content breakdown, voiceover script reference |
| Corporate Websites | Product pages, pricing pages, changelogs, documentation | Competitive comparison, feature tracking |
| Recruitment Platforms | Job title, salary range, requirements, city | Salary analysis, job capability breakdown |
| Documentation & Blogs | Body text, table of contents, code blocks | Information collation, technical research |

The manual provides four common scenarios, each with a directly adaptable instruction. Cross-border e-commerce data collection: Open a competitor's store page, collect the title, price, sales volume, and number of reviews for the first 60 products, organize into a table, count product quantity and average review count by price range, and identify common characteristics among the 10 products with the highest review counts. Negative review analysis: Collect all one-star and two-star reviews, categorize them into quality, logistics, sizing, and customer service, provide three original text citations per category, and finally summarize the three most frequently mentioned issues.

Competitive research: Open three competitors' pricing and update pages simultaneously, organize their package structures, prices, and recent updates, output a comparison table, then re-read their user discussions to supplement with the most frequently asked user questions. Pain point tracking: Search for relevant discussions on Zhihu, read the answers under the first 20 questions, extract specific pain points, rank by frequency of occurrence, cite original sources, and then determine which points fall within the product's addressable scope.

## 4. Learns You Better Over Time

During use, Talos records three types of information, all stored locally and viewable/deletable in settings.

| Type | What is Recorded | Boundaries |
| --- | --- | --- |
| Site Configuration | Data row positions, field mapping, pagination method, access interval and rate-limiting feedback | Saved per domain and page type; becomes invalid after a site redesign; list page configurations do not apply to detail pages |
| Skill Self-Learning | Content repeatedly corrected and steps repeatedly supplemented within the same type of task | Only provides modification suggestions, requires confirmation to write; each modification is versioned and rollback-able; can be turned off in settings |
| Personal Memory | Long-term preferences, project background, hard constraints | Does not record temporary requirements for the current session, undecided plans, passwords, IDs, or addresses; recommended to keep under a dozen items |

The three serve different functions: site configuration handles how information is obtained, personal memory maintains consistent work habits, and Skill carries complete processes. Interruptions caused by expired login sessions are unrelated to configuration; just re-login.

## 5. Scenario 1: Learning

Capabilities include building a personal knowledge base, breaking down learning videos and PPTs, intensive paper reading, and filling out experiment reports within specified templates. The manual provides the inputs and outputs for four real tasks.

| Task | Input | Output |
| --- | --- | --- |
| Courseware to Notes | 57-page courseware PPT | 11 knowledge points, 11 review notes, 11 knowledge cards, 1 overview map |
| Long Video to Transcript | 1 hour 6 min open course | 121 segments, ~14,000 characters, Markdown with timestamps per segment |
| Intensive Paper Reading | One arXiv link | ~3,000-character Chinese intensive reading, covering methods, experiments, and conclusions |
| Experiment Report Filling | Report template and experimental data | Complete report retaining original layout |

The instruction for turning courseware into notes is worth replicating structurally: first, state that it should be organized by chapter, with each chapter outputting four parts (what problem this section solves, one sentence per core concept, no more than 8 key conclusions, common pitfalls). Then, synthesize all notes into one docx with a table of contents, produce a separate mermaid mind map, and finally create a two-column self-test checklist. The instruction must also include exception handling: explain the information source if there are no subtitles; if login is needed or pages can't be opened, stop and state which chapter, without skipping; if the course exceeds 20 chapters, split it into two runs to avoid mid-process truncation.

Another path suits situations where you have PPTs, papers, or e-books but don't know where to begin, requiring your participation and not running through everything at once: first, list the coverage, overlaps, and gaps between materials; then, provide a phased learning pathway (objective, no more than 5 concepts, number of sessions, completion criteria); then guide learning phase by phase, advancing only one phase at a time, first presenting the conclusion and derivation (within 600 words), give one example, pose two questions for you to answer, and proceed only after correcting based on your response. The instruction must retain "wait for my answer before continuing"; removing it causes all content to be delivered at once, becoming an extended lecture. Write "material did not cover" for content not in the materials; do not supplement with external knowledge.

## 6. Scenario 2: E-commerce

The e-commerce scenario covers product selection & market analysis, competitor page research, negative review mining, data collection and collation, and product content writing. The key is that data comes from pages, not from memory-based input.

| Task | Input | Output |
| --- | --- | --- |
| Category Product Selection | eBay category page | 246 candidates filtered to 10 products, 7-page comparison PDF |
| Data Collection & Analysis | Product listing page | 120 records, supplemented with 60 non-overlapping records, merged into 180 rows, 5-page report |
| Competitor Negative Review Analysis | Competitor product page | Pain point report categorized by issue type with frequency statistics |
| Listing Writing | Product info and selling points | Title, five bullet points, Description, A+ Content, backend keywords |

The negative review analysis instruction is divided into five segments. The structure can be borrowed directly. The Page Info segment specifies URL or page text, product name, category, and platform. The Execution Requirements segment demands extraction of all visible negative review texts; if collapsed or paginated, state "Current page shows only N reviews; unexpanded content may exist"; do not fabricate; state "Not obtained" if there are no negative reviews. The Analysis Output segment is fixed with seven items: original negative review list, core dissatisfaction points, issue categorization statistics (product quality, logistics, customer service, price, description mismatch, after-sales, other - count each), sentiment intensity distribution, Top 5 high-frequency keywords, signals of false advertising or fraud risk, and 2-3 improvement suggestions.

The product selection analysis instruction prioritizes the conclusion: whether it's worth pursuing (Yes, Cautious, No, with a one-sentence reason), then a pain point table (pain point, frequency, severity), followed by market opportunities (3 addressable ones, 2 industry-wide common problems), differentiated positioning (one-sentence selling point, 3 actionable steps), 2 risk warnings. The entire text is limited to 800 words; do not fabricate content not on the page.

## 7. Scenario 3: Self-Media

The self-media scenario addresses topic research, creating Xiaohongshu and Douyin image-text posts, product promotional videos, script covers & accompanying images, and long video repurposing.

| Task | Input | Output |
| --- | --- | --- |
| Product Promo Video | One-sentence request & product screenshots | 52-second 1080p finished video with subtitles & music |
| Image-Text Materials | One use scenario or selling point | Set of image-text cards and accompanying copy |
| Long Video Clips | 17-minute video | 578 timestamped subtitles, SRT file, 2 clips with sound |
| Industry Content Creation | One-sentence request | 18-page editable PPT, same-version PDF, speaking notes per slide |

When making a promo video, specify the material source and storyboard requirements, e.g., "Make a promo video based on my website, explore its features yourself, and write the storyboard script." For image-text materials, provide a specific scenario or selling point, letting the cards expand on a single piece of information rather than cramming everything in at once.

## 8. Scenario 4: Design & Creation

Design and creation cover game art assets (skill icons, UI elements, character splash art, environment concept art), uniformly styled character and environment images, 3D furniture and product visuals, shoe posters, and promotional materials.

| Task | Input | Output |
| --- | --- | --- |
| Game Splash Art | One-sentence request & style direction | 12 transparent-background sprite splash arts, covering 3 style directions |
| Shoe Design | One-sentence request | 8 shoe concept images & 3:4 social media poster |
| 3D Furniture System | Three structured instructions | 57 furniture pieces, 14×14m two-story villa, draggable editor |
| Photo Transformation Plan | One selfie or environment photo | 4 hairstyle options, or renovation renderings & purchase list |

The key for such tasks is to rigidly define style constraints, including perspective, lighting angle, material, color palette, and output dimensions, ensuring all assets from a batch appear cohesive as a set.

## 9. Scheduled Tasks & Shared Space

Scheduled Tasks allow Talos to automatically execute the same task at specified times, with each result stored in the execution log. This suits daily news briefs, weekly reports, monthly data summaries, and page change monitoring. Creating a rule involves six steps: open the Scheduled Tasks page, create a new rule with a name that clearly indicates its content, set the schedule (e.g., 08:30 daily, or select weekly and check Mon-Fri; one rule covers multiple days), fill in the task instruction, select the model, save, and then manually run it once.

The task instruction is the most critical part. Each scheduled execution is independent and does not carry over the previous conversation's context; the instruction must be complete and able to run standalone. The manual's news brief instruction contains five segments: information source (only read articles published on the execution day); filtering criteria (has a specific product launch or version update, contains verifiable data, impact covers developers or general users; select 5 items); output format (three lines per item: title, one-sentence description under 40 words, original link); additional content (a "Today's Observation" section at the end, within three sentences, no stock price predictions or investment advice); file requirements (output a docx, filename with the day's date, saved to delivery files). Empty result handling must also be written: if all three sites have no new content that day, output a docx containing only "No updates today," do not fill with old news.

After saving, trigger a manual run first to check three things: whether all three sites can be opened or are rate-limited/require login; whether the 5 selected items are indeed today's content; whether the file is generated as required and the filename is correct. If the first run is normal, then hand it over to scheduled execution.

Shared Space distributes Skills, which are verified workflows. First, successfully run a process three times in a personal task, until the inputs are fixed, the process is stable, and the outputs are consistent. Then compile it into a Skill. A shareable Skill must include at least four items: name & trigger word, applicable scenarios, execution steps, output standards. When compiling, remove elements valid only for yourself, such as local paths, personal accounts, or specific folder names. Distribution occurs in three scopes: specific email addresses for one or two colleagues; the entire team via email invitation; a share code for external partners. After receiving, members preview, confirm, and install with one click. When you update once, everyone synchronizes.

## Usage Suggestions

The advice on the last page of the manual is simple: Talos's capabilities can be summarized as reading materials, creating files, and delivering results. When using it for the first time, don't start by studying features; directly submit a piece of work due this week. After completing one task, hand off repetitive ones to Scheduled Tasks, and compile team-shared processes into Skills for distribution via Shared Space.

In terms of specific writing practices, a few bits of experience are worth remembering upfront. Lead with the conclusion: state what you want first, then the background and constraints. Lock down the output format, including filename, fields, page count, and layout requirements. Write exception cases into the instruction, e.g., if a page can't be opened, content is missing, or login is required, stop and inform you instead of making things up. If something needs to be done repeatedly, solidify it into a reusable instruction; run it manually successfully first, then hand it to Scheduled Tasks.

## FAQ

**Does selecting a model take a lot of time?** For most tasks, the balanced tier suffices. Switch to flagship tier for analyzing long documents or tasks requiring a single correct completion; use cost-effective tier for batch cleaning and format conversion. If you need to switch models, do so in a new session to avoid cache resets caused by switching mid-task.

**Will files handed to Talos be lost?** Files produced from historical tasks are all accessible via the delivery portal, centrally stored, and can be opened and shared at any time. Files expand directly in the window; no need to download before viewing.

**What if a website requires login?** Control is handed back to you when a login or CAPTCHA is encountered; execution continues after you complete the login. For content only visible after login, you log in first, then Talos proceeds with collection.

**Do previously scraped sites need reconfirmation next time?** No. Site structure is saved per domain and page type; subsequent collections on the same site type directly apply the saved configuration. Config becomes invalid after a site redesign and requires reconfirmation.

**Will it remember my account passwords?** No. Personal memory only records long-term preferences, project background, and hard constraints. Information like passwords, ID numbers, and addresses is not recorded. All records are stored locally and can be viewed/deleted in settings.

**Can a scheduled task directly use the context of a prior conversation?** No. Each execution is independent; the instruction must be written to run standalone. Information sources, time range, number of items, output format, and empty result handling all must be included within it.
