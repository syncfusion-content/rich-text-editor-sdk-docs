---
layout: post
title: Dialogs in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to set the container, modal mode and z-index of dialogs and handle dialog events in the Vue Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Dialogs in Vue Modern Rich Text Editor

The editor opens dialogs for links, images, video, audio, tables, find and replace, and paste options. `dialogSettings` controls where they appear and how they behave.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Property | Default | Description |
| --- | --- | --- |
| `target` | `null` | Where dialogs are placed. `null` keeps them in the editor; `'body'` places them on the page body, centered in the window. Also accepts a CSS selector or an element |
| `modalMode` | `'Auto'` | `'Auto'` is modal on mobile and non-modal on desktop; `'Modal'` always shows an overlay; `'NonModal'` never does |
| `zIndex` | `1005` | Stacking order of dialogs. The overlay of a modal dialog is one level below |

## Set the dialog container

When the editor is small or inside a scrolling container, place dialogs on the page body so they are not clipped.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-set-dialog-container/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-set-dialog-container/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-set-dialog-container" %}

A selector that doesn't match an element falls back to the editor.

## Prevent a dialog from opening or closing

`beforeDialogOpen` and `beforeDialogClose` fire before a dialog opens or closes. `args.source` names the feature, such as `Link`, `Image` or `Table`. Set `args.cancel` to `true` to stop the action.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-prevent-dialog-opening-closing/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-prevent-dialog-opening-closing/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/dialogs-prevent-dialog-opening-closing" %}

## Close a dialog programmatically

`closeDialog()` closes an open insert dialog. Pass `InsertLink`, `InsertImage`, `InsertVideo`, `InsertAudio` or `InsertTable`.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
import { DialogType } from '@syncfusion/ej2-vue-richtexteditor-ui';

editor.closeDialog(DialogType.InsertLink);
```

## See also

* [Events](./events)
* [Methods](./methods)
