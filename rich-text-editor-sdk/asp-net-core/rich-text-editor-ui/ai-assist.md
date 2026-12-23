---
layout: post
title: AI Assist in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to add AI chat, quick actions, skills and connectors to the ASP.NET Core Modern Rich Text Editor and connect it to your AI provider.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# AI Assist in ASP.NET Core Modern Rich Text Editor

AI Assist adds an AI Chat panel in the sidebar and a menu of AI quick actions, such as improving or summarizing the selected text. Responses can be inserted into the document or replace the selection. Load `EditorExtension.AiAssist`, which is also part of `EditorExtension.Standard`, and connect an AI provider.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Connect an AI provider

Set `AiAssistSettings.Provider` to a provider from `@syncfusion/ej2-interactive-chat`, such as `OpenAIProvider`, that points to your AI endpoint. Without a provider, prompts fail.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.AiAssist })"
    created="onCreated">
    <e-richtexteditorui-aiassistsettings selectedModel="gpt-4o"></e-richtexteditorui-aiassistsettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Bold", "Italic", "|", "AIAssist", "AIQuickActions" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>

<script>
    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.aiAssistSettings.provider = new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' });
        editor.dataBind();
    }
</script>
```

N> Keep your AI service keys on your server. Point the provider to a server endpoint that calls the AI service.

| Toolbar item | Action |
| --- | --- |
| `AIAssist` | Opens or closes the AI Chat panel |
| `AIQuickActions` | Opens the AI quick actions menu |

## Configure AI Assist settings

| Property | Default | Description |
| --- | --- | --- |
| `Provider` | `null` | The AI provider. Required |
| `Models`, `SelectedModel` | `[]`, `''` | Models offered in the model picker, and the model used for new prompts |
| `PromptSuggestions` | `null` (built-in suggestions) | Suggestions shown above the prompt box in a new chat |
| `PromptPlaceholder` | `''` | Placeholder of the prompt box |
| `DisclaimerContent` | `''` | Text under the prompt box. Empty shows the built-in disclaimer |
| `EnableSpeechToText` | `false` | Shows a dictation button in the prompt box |
| `EnableHistory` | `true` | Shows the chat history |
| `PersistenceAdapter` | `null` | Where conversations are stored. By default they are kept in the browser's local storage |
| `QuickActions` | `null` (built-in actions) | Items of the AI quick actions menu |
| `Skills`, `Connectors` | `[]` | Skills and tools the provider can use |
| `AllowCustomConnectors` | `false` | Lets users add their own MCP connectors |
| `AttachmentSettings` | `enable: true`, 20 MB, 5 files | Rules for files attached to prompts |

## Use AI Chat

The AI Chat panel has three views: the chat, the chat history and Skills & connectors. Users type a prompt about the document or the selection, and then insert the response at the cursor or use it to replace the selection.

## Customize AI quick actions

Each quick action has an `id`, `text`, optional `iconCss`, the `prompt` sent, and a `context`: `'Selection'`, `'Document'`, `'None'` or `'Auto'`. Use `items` to make a submenu and `separator` to add a line.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.AiAssist })"
    created="onCreated">
    <e-richtexteditorui-aiassistsettings quickActions="@(new object[] {
        new {
            id = "summarize",
            text = "Summarize",
            prompt = "Summarize the text",
            context = "Selection"
        },
        new {
            id = "tone",
            text = "Change tone",
            items = new object[] {
                new {
                    id = "formal",
                    text = "Formal",
                    prompt = "Rewrite the text in a formal tone",
                    context = "Selection"
                },
                new {
                    id = "friendly",
                    text = "Friendly",
                    prompt = "Rewrite the text in a friendly tone",
                    context = "Selection"
                }
            }
        },
        new { separator = true },
        new {
            id = "title",
            text = "Suggest a title",
            prompt = "Suggest a title for this document",
            context = "Document"
        }
    })"></e-richtexteditorui-aiassistsettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "AIQuickActions" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>

<script>
    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.aiAssistSettings.provider = new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' });
        editor.dataBind();
    }
</script>
```

## Attach files to prompts

The editor does not upload attached files; it passes them to the provider. `AttachmentSettings` sets the limits the prompt box checks: `enable`, `allowedFileTypes`, `maxFileSize` and `maximumCount`.

## Send prompts programmatically

`executeAIPrompt(prompt, context?)` opens AI Chat and sends the prompt. The context defaults to `'Auto'`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.executeAIPrompt('Fix grammar and spelling', 'Selection');
```

## Handle AI Assist events

Use the AI Assist events to check prompts before they are sent, handle failed responses and control how responses are inserted.

| Event | Raised | Arguments |
| --- | --- | --- |
| [BeforeAIPromptSend](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeAIPromptSend) | Before a prompt is sent. Set `cancel` to `true` to stop it | `prompt`, `context`, `skill`, `connectors`, `quickAction`, `cancel` |
| [AiResponseError](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_AiResponseError) | When a response fails | `messageId`, `prompt`, `error`, `code` |
| `BeforeCommandExecute` with `command` `'insertAIContent'` | Before a response is inserted. Set `cancel` to `true` to stop it | `command`, `value` (`content`, `mode` (`'Insert'` or `'Replace'`) and `messageId`), `cancel` |

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.AiAssist })"
    beforeAIPromptSend="onBeforeAIPromptSend"
    beforeCommandExecute="onBeforeCommandExecute"
    created="onCreated">
</ejs-richtexteditorui>

<script>
    function onBeforeAIPromptSend(args) {
        if (args.context.content.length > 20000) {
            args.cancel = true;
        }
    }

    function onBeforeCommandExecute(args) {
        if (args.command === 'insertAIContent') {
            console.log("Inserting AI response in ".concat(args.value.mode, " mode"));
        }
    }

    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.aiAssistSettings.provider = new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' });
        editor.dataBind();
    }
</script>
```

## See also

* [Sidebar](./sidebar)
* [Events](./events)
