---
layout: post
title: Mentions in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to add @mentions with a data source, filtering, templates, avatars and mention events in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Mentions in ASP.NET MVC Modern Rich Text Editor

Mentions let users tag people by typing `@` and choosing from a list. Each mention is stored in the content with the person's ID and name. Load `EditorExtension.Mention`, which is also part of `EditorExtension.Standard`, and configure it with [`MentionSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIMentionSettings.html).

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable mentions with a data source

Set `DataSource` to the list of people, and `Fields` to the names of the ID and display name fields.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-enable-mentions-data-source/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-enable-mentions-data-source/controller.cs %}
{% endhighlight %}
{% endtabs %}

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
| `MentionChar` | `'@'` | Character that opens the popup |
| `MinLength` | `0` | Characters to type after the trigger before suggestions appear |
| `SuggestionCount` | `25` | Most suggestions shown |
| `AllowSpaces` | `true` | Allows spaces in the search text, for full names |
| `FilterType` | `'Contains'` | How the typed text matches `fields.text` |
| `FilteringDelay` | `300` | Delay in milliseconds before filtering |
| `PopupWidth`, `PopupHeight` | `'300px'` | Size of the popup |
| `ItemTemplate` | `null` | Template for each suggestion |
| `NoRecordsTemplate` | `null` | Template shown when nobody matches |
| `UnavailableIds` | `[]` | IDs of people shown as unavailable, such as deactivated users |
| `PastePolicy` | `'text'` | `'text'` pastes mentions from other sources as plain text; `'trusted'` keeps them |

## Customize mention items with templates

The template is for display only; it is not stored in the content.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-customize-mention-items-templates/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-customize-mention-items-templates/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Load suggestions from a server

For a large directory, handle `Filtering` and pass the results to `args.updateData`. `args.signal` cancels a request that is no longer needed.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

@Html.EJS().RichTextEditorUI("editor")
    .Extensions(new EditorExtension[] { EditorExtension.Basic, EditorExtension.Mention })
    .MentionSettings(e => { e.Fields(new { text = "name", value = "id" }); e.Filtering("onMentionSettingsFiltering"); })
    .Render()

<script>
    function onMentionSettingsFiltering(args) {
        fetch('/api/users?search=' + encodeURIComponent(args.text), { signal: args.signal })
            .then(function (response) { return response.json(); })
            .then(function (users) { return args.updateData(users); });
    }
</script>
```

## Handle mention events

Use the mention events to react to searching, inserting and clicking mentions. The following sample handles `MentionClick` to show which person was clicked.

| Event | Raised | Arguments |
| --- | --- | --- |
| `Filtering` | When the search text changes | `text`, `signal`, `updateData`, `cancel` |
| `MentionSelecting` | Before a mention is inserted. You can change `id`, `label` and `kind`, or cancel | `itemData`, `id`, `label`, `kind`, `cancel` |
| `MentionInserted` | After a mention is inserted | `id`, `label`, `kind`, `origin` |
| `MentionClick` | When the user clicks a mention | `id`, `label`, `kind`, `element`, `originalEvent` |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-handle-mention-events/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/mentions-handle-mention-events/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> To notify the people mentioned, read the mention IDs from the saved content on your server. Use `MentionInserted` only for UI hints.

## See also

* [Emoji picker](./emoji-picker)
* [Track changes](../collaboration/track-changes)
* [Comments](../collaboration/comments)
