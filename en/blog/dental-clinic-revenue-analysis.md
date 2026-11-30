---
title: "Taking Over Legacy Systems with Talos: Extracting a Full Month's Bills and Generating Business Analysis from an API-less Clinic System in 5 Minutes"
description: "Facing a clinic management system with no API and export entries buried three menus deep, Talos was used to fetch data in the browser, read across pages, and perform three-layer reconciliation, producing a 12-section business analysis in about 5 minutes."
canonical: https://taloswork.ai/en/blog/dental-clinic-revenue-analysis
language: en
last_updated: 2026-11-06
date_published: 2026-11-06
category: "研究"
---

# Taking Over Legacy Systems with Talos: Extracting a Full Month's Bills and Generating Business Analysis from an API-less Clinic System in 5 Minutes

# Taking Over Legacy Systems with Talos: Extracting a Full Month's Bills and Generating a Business Analysis in 5 Minutes from an API-less Outpatient System

## Project Background

Small and mid-sized outpatient clinics and chain stores commonly remain on systems built years ago: they can create orders, collect payments, and print, but they lack APIs. Exporting a detailed report used to mean navigating through "Reports → Financial Reconciliation → Transaction Details," switching tabs, and clicking a tiny icon in the top-right corner of the table. Producing a monthly business analysis often took finance staff more than half a day.

This time, I used Talos to operate the system directly in the browser: export a full month of bills, read pages with no export button, cross-validate, and produce a business analysis. From full-month export to the report landing on disk took about 5 minutes, requiring no vendor-provided APIs or IT scheduling in between.

![Talos session interface: the system's transaction detail report on the right, operation log on the left](assets/images/blog/dental-clinic-revenue-analysis/01.webp)

## Challenges

All three hurdles stemmed from the system being old. First, no open APIs meant data retrieval relied entirely on interface operations—menu paths, date formats, and the position of the export button all had to be memorized. Second, reports were embedded in iframes, with the export entry being a gear icon in the top-right corner of a table; reading the full page couldn't capture the table content. Third, pages like the warehouse workbench, today's to-dos, and the Youke CRM had no export button at all. The numbers only existed on the screen; to keep a record, you either copied them manually or took screenshots.

The goal was to turn these numbers, scattered across different places, into a business conclusion ready for the clinic director to review.

## Method

No long instructions were written throughout the entire process—just three sentences.

```
Help me open <Outpatient System URL>
```
```
Reports → Financial Reconciliation → Transaction Details, help me export
```
```
Now that I have the revenue analysis data, help me analyze the October data
```
These three sentences contain four essential elements. For the entry point, provide the address; Talos took over the browser, opened the system, stopped at the login page, and handed control back—the username and password never passed through the conversation. The path was copied exactly from the system menu wording, not translated into other terms. Dates used casual language: "export October 16th" works fine, without first checking what format the system accepts. For the analysis, no template was given—one sentence, "help me analyze the October data," and Talos broke down the dimensions on its own.

The execution process had six steps. Take over the browser, stop at the login page, with login completed by me. Enter Reports → Financial Reconciliation → Transaction Details, change the query date to the full month, confirm the record count first, then click export. The export button was hidden in the gear icon at the top-right corner of the table; Talos opened the menu through the interface and selected export. In one session, it consecutively exported three files: bill details, item details, and a list of patients with outstanding balances, with filenames including the time range. For reading pages without an export button—the warehouse workbench's expiry alerts and quantity alerts, the workbench's today's to-dos, and Youke CRM's system tasks—it entered and read each one. When a page popped up a product guide overlay, it closed it first before reading. For local validation: when parsing the Excel files, it first removed the last row's totals (the total row had an empty document number; a direct sum would have doubled the total amount). Then it aligned the receivables and actual collections from three sources: bill details, item details, and revenue summary. Finally, it wrote the report, delivering it along with the original detailed data.

The report was divided into three sections, totaling 12 parts: Scope and Totals (a reconciliation table from three layers of sources, covering billing, discounts, discounted receivables, and actual collections); Structure and Rhythm (revenue composition, payment methods, new vs. returning patients and their sources, doctors, and daily trends); Problems and Actions (overdue payment stratification, a list of data quality issues, and actionable recommendations).

The conclusions weren't built on piling up data but focused on three key points. The three source layers matched perfectly: the receivables and actual collections from bill details, item details, and the revenue summary were completely consistent. Cash-type payments plus medical insurance settlements equaled the actual collections. Numbers could be traced back to documents—only then was the report safe to hand over. The biggest management priority was large bills: roughly 60% of the amount from bills over 10,000 yuan remained uncollected, with the largest ones having only an initial payment. This was the most critical area needing follow-up that month. Outstanding balances were historically accumulated: several hundred patients owed more than 1 million yuan in total, with fewer than 10% of them accounting for nearly 20% of the balance. The report stratified them by amount and could be directly turned into a collection ledger.

The final section provided five recommended actions: set up an installment ledger, verify whether low end-of-month volumes were due to missing entries, make patient source a mandatory field during payment, clean up master data naming, and set a discount approval threshold for high-value items.

## Results

| Step | Manual Approach | Talos |
| --- | --- | --- |
| Finding the export entry | Relied on memorizing menus and icon positions | One sentence specifying the path; found it itself in the interface |
| Exporting details | Clicked page by page, one file at a time | Exported three files consecutively in one session |
| Pages with no export button | Copied manually or took screenshots for records | Directly entered the page and read the data |
| Scope validation | Manually compared two tables | Automatically aligned three source layers |
| Producing the analysis | More than half a day | About 5 minutes |
| System modification | Required vendor APIs or IT scheduling | Not needed; usable as long as the interface can be clicked |

The full-month data extraction and analysis took about 5 minutes, producing a 12-part report and three reviewable original detailed files. The entire process changed no business data in the system; it only performed queries, exports, and reads.

## Business Impact

Systems without APIs no longer need to wait for vendor scheduling. A system that's been running for five years, with software stuck on an old interface version—as long as you can log in and click, you can extract data.

Pages without export buttons now have a solution. Data only displayed on-screen, such as warehouse alerts, to-dos, and customer tasks, can be read by entering the page and compiled into the same report.

Repetitive labor is compressed. The only parts of the instruction that change are the system address, menu path, and month. Next month, just change one date and rerun; the scope and format remain consistent, so month-over-month comparisons don't require realigning headers.

The delivery format is a report plus original detailed data. Conclusions can be used directly, numbers can be verified independently, eliminating an extra round of debating "whether to trust this report."

## FAQ

**The system is very old and has no open APIs. How does Talos extract data?** It operates within the browser following the interface, exactly like a human's manual clicks: enter the menu, fill in the date, click query, click export. The system needs no modification and no API documentation, as long as the account has the corresponding permissions.
**What about data on pages without an 'export' button?** Talos directly enters the page and reads the content on the screen. The warehouse workbench's alert quantities, the workbench's today's to-dos, and the CRM's system tasks were all retrieved this way. For tables with many columns that require horizontal scrolling, it's recommended to prioritize finding an export function; only if none is available, read page by page.
**Will it click incorrectly and change data in the system?** This entire process only involved querying, exporting, and reading pages. It never touched buttons like submit, void, or delete. For tasks involving write operations, it's recommended to clearly state the permitted action scope in the instructions.
**Can it be used on other legacy systems?** Yes. The core method is operating the real interface in a browser to extract data, validating locally, and structuring it into a document. As long as the system can log in, be clicked, and display information, you only need to change the menu path and month. The same applies to store data from retail, food and beverage, and education/training sectors.
