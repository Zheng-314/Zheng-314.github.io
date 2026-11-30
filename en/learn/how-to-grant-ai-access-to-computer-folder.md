---
title: "Granting AI access to computer folders: A step-by-step guide for Mac and Windows"
description: "To grant AI access to computer folders, you need to use a desktop client. First, create a dedicated work folder, then allow the application in macOS Privacy & Security or Windows Controlled Folder Access, and add only this folder within the app."
canonical: https://taloswork.ai/en/learn/how-to-grant-ai-access-to-computer-folder
language: en
last_updated: 2026-11-03
date_published: 2026-11-03
category: "方法指南"
---

# Granting AI access to computer folders: A step-by-step guide for Mac and Windows

# Granting AI Access to Computer Folders: Step-by-Step Setup for Mac and Windows

To grant AI access to folders on your computer, you need a desktop AI client: first create a dedicated working folder. In macOS's permission pop-up or "Files and Folders" settings, allow the app (on Windows, check the allowed list for "Controlled folder access"), then add only this folder within the app. If you are using the web version of a chat AI, it generally can only receive files you manually upload. If you are using a company computer, permissions may be centrally managed by IT.

## What to Prepare Before Granting Access: A Dedicated Folder and the Concept of Three Permission Layers

Before granting AI folder access, first prepare a dedicated folder that contains only the materials for the current task. Also, understand what each of the three layers—system permissions, in-app authorization, and data destination—manages.

Each of the three permission layers manages something different:

- **System Permissions**: In macOS, "Privacy & Security" controls whether an app can read locations like "Documents," "Desktop," and "Downloads." Windows primarily relies on user account permissions, and Microsoft Defender's [Controlled folder access](https://learn.microsoft.com/en-us/defender-endpoint/controlled-folders) may prevent apps from writing to protected folders.
- **In-App Authorization**: The AI tool itself decides which files can be read or written and what operations can be performed for this task.
- **Data Destination**: Files are read locally, but content processed by the model is sent to the model service provider.

Preparation Checklist:

- Create a new folder, for example "AI_Workspace," and place only the materials or copies needed for this task inside.
- Do not place identity documents, original contracts, keys, or password files inside.
- Back up originals first. On macOS, enable [Time Machine](https://support.apple.com/en-us/104984); on Windows, enable [File History](https://support.microsoft.com/en-us/windows/backup-and-restore-with-file-history-7bf06517-7a9e-4e1f-8b6e-4a0b3a3a3c3c). This prevents errors from writes or overwrites.
- Do not grant access to the entire user directory, an entire disk, or the system drive root.

## How to Let AI Access Only One Folder: Step-by-Step for macOS and Windows

The sequence for granting AI folder access is the same on macOS and Windows: first allow the app at the system level, then add only the dedicated folder within the app, then clearly specify input and output locations in the task description, and revoke permissions when done. The menu names below are valid as of October 2026.

1. **Place materials into the dedicated folder.** It is recommended to place it under "Documents," with a short path and no special characters, making it easier to reference accurately in tasks.
2. **macOS: Click "Allow" in the pop-up.** When an app first accesses protected locations like "Documents," "Desktop," or "Downloads," the system will present a permission pop-up. If you mistakenly clicked "Don't Allow," on macOS 13 and later, go to "System Settings → Privacy & Security → Files and Folders," find the app, manually toggle the switch on, and then restart the app (see [Apple Support instructions](https://support.apple.com/guide/mac-help/control-access-to-files-and-folders-on-mac-mchld5a35146/mac)).
3. **macOS: Do not enable "Full Disk Access" for ordinary tasks.** "Files and Folders" grants access only to designated categories of locations, whereas according to [Apple's Privacy & Security settings instructions](https://support.apple.com/guide/mac-help/change-privacy-security-settings-on-mac-mchl211c911f/mac), "Full Disk Access" also includes data from apps like Mail and Messages. For just reading and writing a working folder, the former is sufficient.
4. **Windows 11: Confirm the app is not being blocked.** Desktop apps inherit the file permissions of the current user account by default and usually do not ask for folder-by-folder confirmation. If you have Controlled folder access enabled, go to "Windows Security → Virus & threat protection → Ransomware protection → Manage ransomware protection → Allow an app through Controlled folder access" and add the app there. Do not simply disable this feature entirely.
5. **In the AI app, add only this one folder.** When only reading and summarizing, try to avoid granting write permissions. When you need to deliver files, specify the output location separately.
6. **Clearly define boundaries in the task description.** For example: "Read files from AI_Workspace/input, save results to AI_Workspace/output, do not modify or delete original files." Taking the [Talos desktop AI workspace](/) as an example, it reads materials, invokes tools, and progresses steps within the scope you authorize, capable of processing PDF, Word, PPTX, and images together and directly delivering files.
7. **Revoke permissions when done.** macOS: Turn off the corresponding toggle in "Files and Folders," or remove the app from the "Full Disk Access" list. Windows: Remove the app from the allowed list for Controlled folder access, or move the materials out of the working folder.

## AI Can't Find or Save Files? Common Troubleshooting

If AI cannot read or save files, the cause usually lies in one of these four areas: an incorrect path, cloud drive files being merely placeholders, system permissions not granted, or the file itself being locked. Check item by item according to the table below.

| Symptom | Common Cause | Solution |
|---|---|---|
| "File not found" prompt | Incorrect path, or file is not inside the authorized folder | Verify the path, move the file into the working folder |
| Cannot read files in iCloud Drive | "Optimize Mac Storage" is enabled, so only placeholders exist locally | In Finder, right-click the file and select "Download Now" (see [Apple Support instructions](https://support.apple.com/guide/mac-help/save-disk-space-with-icloud-mchl1a02d711/mac)) |
| Cannot read files in OneDrive | "Files On-Demand" has not downloaded them locally | Right-click and select "Always keep on this device" (see [Microsoft Support instructions](https://support.microsoft.com/en-us/office/save-disk-space-with-onedrive-files-on-demand-for-windows-0e6860d3-d9f3-4971-b321-7092438fb38e)) |
| Can read but cannot save on Windows | Blocked by Controlled folder access, file is set to read-only, or file is occupied by another program | Add the app to the allowed list; uncheck "Read-only" in "Properties"; close the program occupying the file |
| macOS permission pop-up did not appear | You previously clicked "Don't Allow" | Manually enable it in "Files and Folders" |

A common mistake is: after a failed save, directly turning off Defender or system protection. The correct approach is to add an exception for only this one app.

## FAQ

### After authorization, will files be uploaded to the cloud or the model company?

Local storage and model processing are two different things. Talos’ conversations, files, skills, and configurations are saved locally by default and will not be automatically uploaded to Nexora AI Limited's servers. However, when AI-read content is handed over to the model for processing, it will be sent to the model service provider you selected. When using built-in credits, requests are forwarded through Nexora AI's gateway; when using your own API Key, requests are sent directly from your device to the service provider. See the [Privacy Policy](/privacy) for details. Sensitive data should be desensitized first.

### Is it safe to grant folder access to AI? Will it delete or modify my files?

An AI application with write permission may modify or overwrite files within the authorized scope. The level of risk depends on the scope you grant. If you only place copies, state "do not modify original files" in the task, and enable backups beforehand, the impact of any error is limited to this folder. Also, AI outputs may be inaccurate or incomplete; you must verify the delivered results yourself.

### Can AI like the web version of ChatGPT directly read folders on my computer?

Web-based chat AIs generally cannot directly read local folders; they can only process files you manually upload and cannot write results back to your disk. As of October 2026, the web version of ChatGPT also processes files through your manual uploads, see OpenAI's [File Uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq). To have AI process an entire folder at once and save completed files to a specified local location, you need a desktop client or a local agent-type tool.

### Can I grant file access to AI on a company computer?

Whether a company computer can grant access depends on the IT management policies. Group policies, device management, or administrator privileges may restrict you from installing apps, adding exceptions for Controlled folder access, or modifying macOS privacy settings. Please contact IT for confirmation first. Do not bypass restrictions on your own, and do not place company materials within the authorized scope of personal AI tools.
