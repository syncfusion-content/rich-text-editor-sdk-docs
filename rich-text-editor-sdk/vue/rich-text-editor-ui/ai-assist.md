---
layout: post
title: AI Assist in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to add AI chat, quick actions, skills and connectors to the Vue Modern Rich Text Editor and connect it to your AI provider.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# AI Assist in Vue Modern Rich Text Editor

AI Assist adds an AI Chat panel in the sidebar and a menu of AI quick actions, such as improving or summarizing the selected text. Responses can be inserted into the document or replace the selection. Load `aiAssistExtension`, which is also part of `standardExtension`, and connect an AI provider.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Connect an AI provider

Set `aiAssistSettings.provider` to a provider from `@syncfusion/ej2-interactive-chat`, such as `AgentOpenAIProvider`, that points to your AI endpoint. Without a provider, prompts fail.

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, aiAssistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { AgentOpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const extensions = [basicExtension, aiAssistExtension];

const aiAssistSettings = {
    provider: new AgentOpenAIProvider({ url: 'https://example.com/api/chat' }),
    selectedModel: 'gpt-4o'
};

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'AIAssist', 'AIQuickActions'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

N> Keep your AI service keys on your server. Point the provider to a server endpoint that calls the AI service.

| Toolbar item | Action |
| --- | --- |
| `AIAssist` | Opens or closes the AI Chat panel |
| `AIQuickActions` | Opens the AI quick actions menu |

## Configure AI Assist settings

| Property | Default | Description |
| --- | --- | --- |
| `provider` | `null` | The AI provider. Required |
| `models`, `selectedModel` | `[]`, `''` | Models offered in the model picker, and the model used for new prompts |
| `promptSuggestions` | `null` (built-in suggestions) | Suggestions shown above the prompt box in a new chat |
| `promptPlaceholder` | `''` | Placeholder of the prompt box |
| `disclaimerContent` | `''` | Text under the prompt box. Empty shows the built-in disclaimer |
| `enableSpeechToText` | `false` | Shows a dictation button in the prompt box |
| `enableHistory` | `true` | Shows the chat history |
| `persistenceAdapter` | `null` | Where conversations are stored. By default they are kept in the browser's local storage |
| `quickActions` | `null` (built-in actions) | Items of the AI quick actions menu |
| `skills`, `connectors` | `[]` | Skills and tools the provider can use |
| `allowCustomConnectors` | `false` | Lets users add their own MCP connectors |
| `attachmentSettings` | `enable: true`, 20 MB, 5 files | Rules for files attached to prompts |

## Use AI Chat

The AI Chat panel has three views: the chat, the chat history and Skills & connectors. Users type a prompt about the document or the selection, and then insert the response at the cursor or use it to replace the selection.

## Customize AI quick actions

Each quick action has an `id`, `text`, optional `iconCss`, the `prompt` sent, and a `context`: `'Selection'`, `'Document'`, `'None'` or `'Auto'`. Use `items` to make a submenu and `separator` to add a line.

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, aiAssistExtension, basicExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { AgentOpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const extensions = [basicExtension, aiAssistExtension];

const aiAssistSettings = {
    provider: new AgentOpenAIProvider({ url: 'https://example.com/api/chat' }),
    quickActions: [
        { id: 'summarize', text: 'Summarize', prompt: 'Summarize the text', context: 'Selection' },
        { id: 'tone', text: 'Change tone', items: [
                { id: 'formal', text: 'Formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
                { id: 'friendly', text: 'Friendly', prompt: 'Rewrite the text in a friendly tone', context: 'Selection' }
            ] },
        { separator: true },
        { id: 'title', text: 'Suggest a title', prompt: 'Suggest a title for this document', context: 'Document' }
    ]
};

const toolbarSettings = { items: ['AIQuickActions'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## Attach files to prompts

The editor does not upload attached files; it passes them to the provider. `attachmentSettings` sets the limits the prompt box checks: `enable`, `allowedFileTypes`, `maxFileSize` and `maximumCount`.

## Send prompts programmatically

`executeAIPrompt(prompt, context?)` opens AI Chat and sends the prompt. The context defaults to `'Auto'`.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.executeAIPrompt('Fix grammar and spelling', 'Selection');
```

## Handle AI Assist events

Use the AI Assist events to check prompts before they are sent, handle failed responses and control how responses are inserted.

| Event | Raised | Arguments |
| --- | --- | --- |
| `beforeAIPromptSend` | Before a prompt is sent. Set `cancel` to `true` to stop it | `prompt`, `context`, `skill`, `connectors`, `quickAction`, `cancel` |
| `aiResponseError` | When a response fails | `messageId`, `prompt`, `error`, `code` |
| `beforeCommandExecute` with `command` `'insertAIContent'` | Before a response is inserted. Set `cancel` to `true` to stop it | `command`, `value` (`content`, `mode` (`'Insert'` or `'Replace'`) and `messageId`), `cancel` |

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        @beforeAIPromptSend="onBeforeAIPromptSend"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, aiAssistExtension, basicExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { AgentOpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const extensions = [basicExtension, aiAssistExtension];

const aiAssistSettings = { provider: new AgentOpenAIProvider({ url: 'https://example.com/api/chat' }) };

const onBeforeAIPromptSend = (args) => {
    if (args.context.content.length > 20000) {
        args.cancel = true;
    }
};

const onBeforeCommandExecute = (args) => {
    if (args.command === 'insertAIContent') {
        console.log(`Inserting AI response in ${args.value.mode} mode`);
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## See also

* [Sidebar](./sidebar)
* [Events](./events)
