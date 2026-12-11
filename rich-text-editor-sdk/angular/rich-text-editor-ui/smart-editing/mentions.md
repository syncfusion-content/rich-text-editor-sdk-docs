---
layout: post
title: Mentions in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to add @mentions with a data source, filtering, templates, avatars and mention events in the Angular Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Mentions in Angular Modern Rich Text Editor

Mentions let users tag people by typing `@` and choosing from a list. Each mention is stored in the content with the person's ID and name. Load `mentionExtension`, which is also part of `standardExtension`, and configure it with `mentionSettings`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable mentions with a data source

Set `dataSource` to the list of people, and `fields` to the names of the ID and display name fields.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-enable-mentions-data-source/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-enable-mentions-data-source/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-enable-mentions-data-source" %}

## Map mention data fields

| Field | Description |
| --- | --- |
| `text` | Display name stored in the mention |
| `value` | ID stored in the mention |
| `kind` | Optional type of the mention |
| `iconCss`, `groupBy` | Icon and grouping in the popup only |
| `avatarUrl`, `color` | Avatar image and color of the person, also used by features such as track changes |

## Configure mention behavior

| Property | Default | Description |
| --- | --- | --- |
| `mentionChar` | `'@'` | Character that opens the popup |
| `minLength` | `0` | Characters to type after the trigger before suggestions appear |
| `suggestionCount` | `25` | Most suggestions shown |
| `allowSpaces` | `true` | Allows spaces in the search text, for full names |
| `filterType` | `'Contains'` | How the typed text matches `fields.text` |
| `filteringDelay` | `300` | Delay in milliseconds before filtering |
| `popupWidth`, `popupHeight` | `'300px'` | Size of the popup |
| `itemTemplate` | `null` | Template for each suggestion |
| `noRecordsTemplate` | `null` | Template shown when nobody matches |
| `unavailableIds` | `[]` | IDs of people shown as unavailable, such as deactivated users |
| `pastePolicy` | `'text'` | `'text'` pastes mentions from other sources as plain text; `'trusted'` keeps them |

## Customize mention items with templates

The template is for display only; it is not stored in the content.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-customize-mention-items-templates/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-customize-mention-items-templates/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-customize-mention-items-templates" %}

## Load suggestions from a server

For a large directory, handle `filtering` and pass the results to `args.updateData`. `args.signal` cancels a request that is no longer needed.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, mentionExtension, MentionFilteringEventArgs,
    RichTextEditorUIModel, MentionSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [mentionSettings]='mentionSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, mentionExtension];

    public mentionSettings: MentionSettingsModel = {
        fields: { text: 'name', value: 'id' },
        filtering: (args: MentionFilteringEventArgs) => {
            fetch('/api/users?search=' + encodeURIComponent(args.text), { signal: args.signal })
                .then((response: Response) => response.json())
                .then((users: { [key: string]: Object }[]) => args.updateData(users));
        }
    };
}
```

## Handle mention events

Use the mention events to react to searching, inserting and clicking mentions. The following sample handles `mentionClick` to show which person was clicked.

| Event | Raised | Arguments |
| --- | --- | --- |
| `filtering` | When the search text changes | `text`, `signal`, `updateData`, `cancel` |
| `mentionSelecting` | Before a mention is inserted. You can change `id`, `label` and `kind`, or cancel | `itemData`, `id`, `label`, `kind`, `cancel` |
| `mentionInserted` | After a mention is inserted | `id`, `label`, `kind`, `origin` |
| `mentionClick` | When the user clicks a mention | `id`, `label`, `kind`, `element`, `originalEvent` |

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-handle-mention-events/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-handle-mention-events/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/mentions-handle-mention-events" %}

N> To notify the people mentioned, read the mention IDs from the saved content on your server. Use `mentionInserted` only for UI hints.

## See also

* [Emoji picker](./emoji-picker)
* [Track changes](../collaboration/track-changes)
* [Comments](../collaboration/comments)
