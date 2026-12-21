---
layout: post
title: AI Assist in React Modern Rich Text Editor | Syncfusion
description: Learn how to use AI chat, quick actions, prompt suggestions, skills, connectors, conversation history and file uploads in the React Modern Rich Text Editor, and connect it to your AI provider.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# AI Assist in React Modern Rich Text Editor

AI Assist adds an AI Chat panel in the sidebar and a menu of AI quick actions, such as improving or summarizing the selected text. Responses can be inserted into the document or replace the selection. Load `aiAssistExtension`, which is also part of `standardExtension`, and connect an AI provider.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Connect an AI provider

Set `aiAssistSettings.provider` to a provider from `@syncfusion/ej2-interactive-chat`, such as `OpenAIProvider`, that points to your AI endpoint. Without a provider, prompts fail.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    selectedModel: 'gpt-4o'
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'AIAssist', 'AIQuickActions'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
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
| `models`, `selectedModel` | `[]`, `''` | Models offered in the model picker, and the model used for new prompts. See [Model configuration](#model-configuration) |
| `promptSuggestions` | `null` (built-in suggestions) | Suggestions shown above the prompt box in a new chat. `[]` shows none. See [Prompt suggestions](#prompt-suggestions) |
| `promptPlaceholder` | `''` (localized default) | Placeholder of the prompt box |
| `disclaimerContent` | `''` (localized default) | Text under the prompt box |
| `enableSpeechToText` | `false` | Shows a dictation button in the prompt box |
| `enableHistory` | `true` | Shows the History button and the conversation history view. See [Conversation history](#conversation-history) |
| `persistenceAdapter` | `null` | Where conversations, drafts and preferences are stored. See [Persistence](#persistence) |
| `quickActions` | `null` (built-in actions) | Items of the AI quick actions menu. See [Customize AI quick actions](#customize-ai-quick-actions) |
| `skills`, `connectors` | `[]` | Skills and connectors the user can choose from. See [Skills and connectors](#skills-and-connectors) |
| `allowCustomConnectors` | `false` | Lets users add their own remote MCP servers as connectors |
| `attachmentSettings` | `enable: true`, 20 MB, 5 files | Rules for files attached to prompts. See [Attach files to prompts](#attach-files-to-prompts) |

Changes to `aiAssistSettings` at run time apply to the open AI Chat panel and the quick actions menu.

## Use AI Chat

The AI Chat panel has three views: the chat, the conversation history and Skills & connectors. The header of the panel has these buttons:

* **New chat** starts an empty conversation.
* **History** opens the conversation history. It is hidden when `enableHistory` is `false`.
* **Skills & connectors** opens the Skills & connectors view.

Type a prompt about the document or the selection, then send it with the send button. The `+` menu of the prompt box also lists the skills and connectors, and ends with **Manage skills & connectors**, which opens the Skills & connectors view.

Each response has its own action buttons. See [Response actions](#response-actions).

### Response actions

Each response in the chat has these buttons:

| Button | Action |
| --- | --- |
| Insert | Adds the response to the document. See [Insert and Replace](#insert-and-replace) |
| Replace | Replaces the text that was selected when the prompt was sent with the response |
| Copy | Copies the response text to the clipboard. The button shows a check mark for a moment |
| Regenerate | Asks the provider for a new response to the same prompt |
| Read aloud | Reads the response aloud. See [Read aloud](#read-aloud) |

#### Insert and Replace

`Insert` adds the response after the selected text, or at the cursor when no text is selected. `Replace` replaces the selected text. When you click the button, the editor uses the text you have selected at that moment. If nothing is selected, it uses the selection that was saved when the prompt was sent. When that selection is empty, `Replace` inserts the response instead.

The response is converted from Markdown to the editor's content, so headings, lists, tables and emphasis are kept.

N> `Insert` and `Replace` do nothing when the editor is read-only or disabled. See [Read-only editor](#read-only-editor).

#### Read aloud

**Read aloud** reads a response with the speech synthesis of the browser. Click the button again to stop the playback. Starting another response stops the current one. Markdown symbols and code blocks are skipped, and only the first 3,000 characters are read.

If the browser does not support speech synthesis, the editor shows a message and does not start playback.

### Conversation history

Open the **History** view from the header of the AI Chat panel. The view lists your conversations, newest first, under these group headings: **Today**, **Yesterday**, **Previous 7 days** and **Older**.

| Action | How |
| --- | --- |
| Search | Type in the **Search chats** box. The list filters as you type. When nothing matches, the view shows *No chats match your search.* |
| Open | Click the conversation, or select it with the keyboard and press Enter. The chat view opens with the conversation |
| Rename | Click the rename button of the conversation, or select it and press F2. Enter or leaving the field saves the new title |
| Delete | Click the delete button of the conversation, or select it and press Delete |
| Clear all | Click **Clear all** in the footer. A confirmation dialog asks for confirmation. Deleting every conversation cannot be undone |

The footer shows *Saved in this browser* when the conversations are kept in the browser's local storage. See [Persistence](#persistence).

Click **New chat** in the header to start a new conversation without deleting the old ones.

## Customize AI quick actions

The `AIQuickActions` toolbar item opens a menu of quick actions. Each quick action has these properties:

| Property | Description |
| --- | --- |
| `id` | Unique id. `beforeAIPromptSend` reports it as `quickAction` |
| `text` | Text shown in the menu |
| `iconCss` | CSS classes of the icon shown before the text |
| `prompt` | Prompt sent to the AI. An action without `prompt` and without `items` opens AI Chat with the prompt box focused. `prompt` is ignored when `items` is set |
| `context` | Editor content sent with the prompt: `'Selection'`, `'Document'`, `'None'` or `'Auto'`. See [Selection context](#selection-context) |
| `skill` | Id of a skill from `aiAssistSettings.skills` that is applied to the prompt |
| `items` | Sub-items. An action with `items` opens a submenu instead of sending a prompt |
| `separator` | `true` shows a line instead of an action |

Set `quickActions` to replace the built-in actions. Set it to `[]` to show an empty menu.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, aiAssistExtension, basicExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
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

const toolbarSettings: ToolbarSettingsModel = { items: ['AIQuickActions'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

### Built-in quick actions

Quick actions are one-click writing tasks. When you open the `AIQuickActions` menu, you choose a task such as fixing grammar or translating, and AI Assist sends it to the AI with your text. The result appears in the AI Chat panel, where you can insert it into the document.

If you do not set `quickActions`, the menu shows the built-in actions below. Some actions open a submenu with more choices.

| Action | Submenu | What it does |
| --- | --- | --- |
| Ask AI | None | Opens AI Chat with the prompt box ready for your own question. Nothing is sent yet |
| Chat commands | Summarize, Explain, Find action items, Suggest a title | Summarizes the text, explains it in simple words, lists the action items, or suggests a title |
| Improve writing | None | Improves the wording and keeps the meaning and the formatting |
| Continue writing | None | Writes the next part of the text in the same style |
| Fix grammar & spelling | None | Fixes grammar and spelling and leaves the wording as it is |
| Adjust length | Make shorter, Make longer | Shortens the text and keeps the key points, or adds more detail |
| Change tone | Professional, Casual, Friendly, Confident | Rewrites the text in the tone you choose and keeps the meaning |
| Translate | English, French, German, Spanish, Japanese, Hindi | Translates the text and keeps the formatting |

Most actions work on the selected text when you have selected some, and on the whole document when you have not. See [Selection context](#selection-context).

To show only some of these actions, or your own, set `quickActions` to your own list. Your list replaces the built-in actions. Copy any built-in action you want to keep into your list.

### Selection context

The `context` property decides which editor content is sent with a prompt.

| Value | Content sent |
| --- | --- |
| `'Selection'` | The selected text. The quick action is disabled when no text is selected |
| `'Document'` | The whole document. Sent as Markdown when the Markdown extension is loaded, otherwise as plain text |
| `'None'` | No editor content |
| `'Auto'` | The selected text when text is selected, otherwise the whole document |

When you select text, the selection appears as a quote above the prompt box, so you can see what will be sent. Quick actions with `'Selection'` context are disabled in the menu until you select text. The menu checks the selection each time it opens.

For `executeAIPrompt`, the default context is `'Auto'`. See [Send prompts programmatically](#send-prompts-programmatically).

Use `beforeAIPromptSend` to change or remove the content that is sent. See [Handle AI Assist events](#handle-ai-assist-events).

### Read-only editor

When the editor is read-only (`readOnly`) or disabled (`enabled: false`):

* The AI Chat panel opens, and users can read and send prompts.
* Insert and Replace do nothing, so a response is never written into the document.

Set `readOnly` or `enabled` back to `false` or `true` to enable inserting again.

## Prompt suggestions

When you start a new chat, AI Assist shows a few suggested prompts above the prompt box. They help users see what the assistant can do. Clicking a suggestion sends it as a prompt.

By default, the chat shows these suggestions:

* Summarize this page
* Translate this page
* Analyze for insights
* Create a task tracker

Set `promptSuggestions` to an array of strings to show your own suggestions for your users. Each string appears as the suggestion text and is sent as the prompt. Use short, clear wording that tells users what the assistant will do.

```ts
promptSuggestions: [
    'Summarize the selected text in three bullet points',
    'Check this document for passive voice'
]
```

To hide the suggestions, set `promptSuggestions` to an empty array, `[]`.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, aiAssistExtension, basicExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    promptSuggestions: [
        'Summarize the selected text in three bullet points',
        'Check this document for passive voice',
        'Draft a short meeting agenda from these notes'
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

The default suggestions are localized. To change them, see [Localization](#localization).

## Model configuration

Use `models` to offer a list of models in the model picker of the prompt box, and `selectedModel` to choose the model for new prompts.

| Setting | Behaviour |
| --- | --- |
| `models` | Each model is a `ModelInfo` object with an `id` and a `name`, and optionally a `description`. When the array is empty, the model picker is hidden and the provider's default model is used |
| `selectedModel` | `id` of the model used for new prompts. When it is empty, the provider's default is used |

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, aiAssistExtension, basicExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    models: [
        { id: 'gpt-4o', name: 'GPT-4o', description: 'Best for complex writing' },
        { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast for short edits' }
    ],
    selectedModel: 'gpt-4o-mini'
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

Users can change the model in the picker. Their choice is saved with the preferences. See [Persistence](#persistence).

## Skills and connectors

Skills and connectors give the AI extra instructions and tools. Users choose them from the `+` menu of the prompt box, or manage them in the Skills & connectors view.

### Skills

A skill is a set of instructions for the AI, optionally with an example prompt. Define skills in `aiAssistSettings.skills`. Each skill is a `Skill` object:

| Property | Description |
| --- | --- |
| `id` | Unique id. Reported in `beforeAIPromptSend` as `skill`, and used by quick actions |
| `name` | Name shown in the menu and in the prompt box |
| `description` | Text shown in the Skills & connectors view |
| `instructions` | Instructions added for the AI when the skill is used |
| `sample` | Example prompt text added to the prompt box when the user chooses **Try it** |
| `tools` | Tools the skill uses, as an object that maps a connector id to a list of tool ids |

Users cannot create skills in the interface. Add them to `skills` in your code.

When a user chooses **Try it** on a skill in the Skills & connectors view, the editor starts a new chat with the skill in the prompt box and its sample text after it.

A quick action can use a skill with its `skill` property:

```ts
const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    skills: [
        {
            id: 'review',
            name: 'Review',
            description: 'Checks grammar, clarity and tone',
            instructions: 'Review the text for grammar, clarity and tone. List each change with a reason.',
            sample: 'Review this text for clarity'
        }
    ],
    quickActions: [
        { id: 'review', text: 'Review text', skill: 'review', context: 'Selection' }
    ]
};
```

### Connectors

A connector gives the AI access to a set of tools, such as a search service or a remote MCP server. Define them in `aiAssistSettings.connectors`. Each connector is a `Connector` object with an `id`, a `name`, an optional `description` and a list of `tools`. Each tool has an `id` and an optional `description`.

A connector is on unless its `enabled` property is `false`. Users can turn a connector on or off in the Skills & connectors view. The prompt sent through `beforeAIPromptSend` lists the ids of the connectors that are on.

### Add custom connectors

Set `allowCustomConnectors` to `true` to let users add their own remote MCP servers. A custom connector is a connector that the user adds in the Skills & connectors view. Open that view from the AI Chat panel, then start adding a connector.

A custom connector is described by these properties. They are the details the connector API accepts when a remote MCP server is added:

| Property | Required | Description |
| --- | --- | --- |
| `name` | Yes | Name of the connector |
| `serverUrl` | Yes | Address of the remote MCP server. The server can use Streamable HTTP or SSE |
| `authorization` | No | Bearer token the server needs to accept requests. Kept in memory only |
| `description` | No | Short text that explains what the connector does |

The tools of the server are found when the AI first uses the connector.

```ts
const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    allowCustomConnectors: true
};
```

To manage a custom connector, open the Skills & connectors view. Users can turn it on or off, or remove it from the list.

Custom connectors are saved with the user's preferences, but the bearer token is not. It is kept in memory only, so users enter it again after they reload the page. See [Persistence](#persistence).

N> Never put an AI service key or a token for a remote server in your page's code. Keep them on your server.

## Attach files to prompts

Users attach files with the `+` menu, by pasting, or by dropping files onto the prompt box. `attachmentSettings` sets the limits the prompt box checks:

| Property | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Shows the file options in the `+` menu and allows pasting and dropping files |
| `allowedFileTypes` | `''` | Allowed file types, separated by commas: extensions such as `.pdf,.png`, MIME types, or patterns such as `image/*`. When empty, the built-in list is used |
| `maxFileSize` | `20971520` (20 MB) | Largest file, in bytes |
| `maximumCount` | `5` | Most files per prompt |

The editor does not store the files. The provider handles them through two members, `upload` and `removeUpload`.

### Provider upload hooks

The provider object you pass in `aiAssistSettings.provider` implements these members:

| Member | Called when | Parameters | Returns |
| --- | --- | --- | --- |
| `upload` | The user attaches a file | `file: File`, the file the user chose | A promise of an object with `fileId: string` (required) and `thumbnailUrl?: string` (optional). When a thumbnail URL is returned, the image preview uses it |
| `removeUpload` | The editor releases an attached file, for example when the user removes it | `fileId: string`, the id that `upload` returned | Nothing |

Use the `fileId` from `upload` to refer to the file in your AI service. Use `removeUpload` to delete the file on your server.

N> `attachmentSettings` only limits what the prompt box accepts. Check the type and size of each file again on your server.

N> `attachmentSettings` only limits what the prompt box accepts. Check the type and size of each file again on your server.

## Persistence

AI Assist keeps three kinds of data:

| Data | Saved |
| --- | --- |
| Conversations | Every chat, with its title and messages |
| Drafts | The unsent text in the prompt box of each conversation |
| Preferences | The selected model, the connectors that are on, and the custom connectors. The bearer tokens of custom connectors are not saved |

By default, the data is saved in the browser's local storage. The storage key contains the id of the editor, so two editors on one page keep separate data. The footer of the History view shows *Saved in this browser* in this case.

To save the data on your server, or to use another storage, set `persistenceAdapter` to an object that implements the `PersistenceAdapter` interface from `@syncfusion/ej2-interactive-chat`. The adapter has these methods:

| Method | Purpose |
| --- | --- |
| `loadThreads()` | Returns the saved conversations |
| `saveThread(thread)` | Saves a conversation |
| `deleteThread(id)` | Deletes a conversation |
| `deleteAll()` | Deletes every conversation |
| `loadPreferences()` | Returns the saved preferences |
| `savePreferences(preferences)` | Saves the preferences |
| `loadDraft(threadId)` | Returns the unsent text of a conversation, or `null` |
| `saveDraft(threadId, draft)` | Saves the unsent text of a conversation, or clears it when `draft` is `null` |

To keep the default browser storage under a different name, use `LocalPersistence`:

```ts
import { LocalPersistence } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    persistenceAdapter: new LocalPersistence('support-desk')
};
```

N> Conversations saved in the browser stay on that device and in that browser. Clearing the browser's data deletes them.

## Localization

AI Assist strings are part of the editor's `richtexteditor-ui` locale. They are in English by default, and any key you do not translate falls back to English. Load your translations with `L10n.load` and set `locale`, as described in [Globalization](./globalization).

```ts
import * as React from 'react';
import { L10n } from '@syncfusion/ej2-base';
import {
    RichTextEditorUIComponent, aiAssistExtension, basicExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            aiChat: 'KI-Chat',
            aiPromptPlaceholder: 'KI zu diesem Dokument fragen',
            aiDisclaimer: 'KI kann Fehler machen. Bitte vor dem Einfügen prüfen.',
            aiSuggestSummarize: 'Diese Seite zusammenfassen',
            aiInsert: 'Einfügen',
            aiReplace: 'Ersetzen'
        }
    }
});

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist', 'AIQuickActions'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            locale="de-DE"
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

The following keys are used by AI Assist:

| Area | Keys |
| --- | --- |
| Toolbar and panel | `aiAssist`, `aiQuickActions`, `aiChat`, `aiNewChat`, `aiHistory`, `aiSkillsConnectors`, `aiManageSkillsConnectors`, `aiBack` |
| Prompt box | `aiPromptPlaceholder`, `aiDisclaimer`, `aiWelcome` |
| Prompt suggestions | `aiSuggestSummarize`, `aiSuggestTranslate`, `aiSuggestAnalyze`, `aiSuggestTasks` |
| Response actions | `aiInsert`, `aiReplace`, `aiCopy`, `aiRegenerate`, `aiReadAloud` |
| Conversation history | `aiHistorySearch`, `aiHistoryEmpty`, `aiHistoryNoMatch`, `aiRenameChat`, `aiDeleteChat`, `aiClearAll`, `aiClearAllTitle`, `aiClearAllContent`, `aiCancel`, `aiToday`, `aiYesterday`, `aiPrevious7Days`, `aiOlder`, `aiSavedInBrowser`, `aiMessageCount`, `aiMessageCountOne` |
| Quick actions | `aiAskAI`, `aiChatCommands`, `aiSummarize`, `aiExplain`, `aiActionItems`, `aiSuggestTitle`, `aiImproveWriting`, `aiContinueWriting`, `aiFixGrammar`, `aiAdjustLength`, `aiMakeShorter`, `aiMakeLonger`, `aiChangeTone`, `aiToneProfessional`, `aiToneCasual`, `aiToneFriendly`, `aiToneConfident`, `aiTranslate`, `aiLanguageEnglish`, `aiLanguageFrench`, `aiLanguageGerman`, `aiLanguageSpanish`, `aiLanguageJapanese`, `aiLanguageHindi` |

N> The built-in quick action prompts are written in English. The tone and language names inside them come from the locale. To change a prompt, define the action in `quickActions`.

## Send prompts programmatically

`executeAIPrompt(prompt, context?)` opens AI Chat and sends the prompt. The context defaults to `'Auto'`. It does nothing when `aiAssistExtension` is not loaded.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.executeAIPrompt('Fix grammar and spelling', 'Selection');
```

## Handle AI Assist events

Use the AI Assist events to check prompts before they are sent, handle failed responses and control how responses are inserted.

| Event | Raised | Arguments |
| --- | --- | --- |
| `beforeAIPromptSend` | Before a prompt is sent. Set `cancel` to `true` to stop it | `prompt`, `context` (`type` and `content`), `skill`, `connectors`, `quickAction`, `cancel` |
| `aiResponseError` | When a response fails | `messageId`, `prompt`, `error`, `code` |
| `beforeCommandExecute` with `command` `'insertAIContent'` | Before a response is inserted. Set `cancel` to `true` to stop it | `command`, `value` (`content`, `mode` (`'Insert'` or `'Replace'`) and `messageId`), `cancel` |

`context.content` holds the text that is sent. Change it in `beforeAIPromptSend`, or set `context.type` to `'None'` to send no content. `skill` is the id of the skill that is used, or an empty string. `connectors` lists the ids of the connectors that are on. `quickAction` is the id of the quick action that sent the prompt, or an empty string when the user typed it.

`code` is the error code reported by the provider, such as `rate_limited`.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, aiAssistExtension, basicExtension, AIPromptSendEventArgs,
    BeforeCommandExecuteEventArgs, AIAssistSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = { provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }) };

const beforeAIPromptSend = (args: AIPromptSendEventArgs) => {
    if (args.context.content.length > 20000) {
        args.cancel = true;
    }
};

const beforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
    if (args.command === 'insertAIContent') {
        console.log(`Inserting AI response in ${args.value.mode} mode`);
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            beforeAIPromptSend={beforeAIPromptSend}
            beforeCommandExecute={beforeCommandExecute}
        />
    );
}

export default App;
```

## See also

* [Sidebar](./sidebar)
* [Events](./events)
* [Globalization](./globalization)
* [Security](./security)
