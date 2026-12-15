---
layout: post
title: Full-Screen Mode in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to open the Angular Modern Rich Text Editor in full screen, choose the full view or document layout, and control it from code.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Full-Screen Mode in Angular Modern Rich Text Editor

Full-screen mode expands the editor to fill the browser window. Load `fullScreenExtension`, which is also part of `standardExtension`, and add the `FullScreen` toolbar item.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Add the full-screen toolbar item

Load `fullScreenExtension` and add the `FullScreen` item to the toolbar to let users expand the editor to fill the browser window.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-add-full-screen-toolbar-item/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-add-full-screen-toolbar-item/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-add-full-screen-toolbar-item" %}

Clicking the item enters full screen; clicking it again, or pressing Esc, leaves it. The content, the selection and the undo history are kept. While full screen is active, the page behind the editor does not scroll.

## Choose a full-screen layout

`fullScreenMode` sets the layout of the editor in full screen.

| Value | Layout |
| --- | --- |
| `'fullView'` (default) | The content uses the full width of the window |
| `'document'` | The content is shown as a centered page, like a word processor |

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-choose-full-screen-layout/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-choose-full-screen-layout/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-choose-full-screen-layout" %}

You can change `fullScreenMode` while the editor is in full screen; the layout updates without leaving full screen.

## Enter and exit full screen programmatically

Use `editor.ui.fullScreen` when `fullScreenExtension` is loaded.

| Method | Description |
| --- | --- |
| `enter()` | Enters full screen. Does nothing when full screen is already active |
| `exit()` | Leaves full screen. Does nothing when full screen is not active |
| `toggle()` | Enters or leaves full screen |

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
// Template: <button (click)="expand()">Expand</button>
public expand(): void {
    editor.ui.fullScreen.toggle();
}
```

## Full-screen keyboard shortcut

Press Ctrl + Shift + F (Cmd + Shift + F on macOS) to enter full screen and Esc to leave it. To change the shortcut, set the `full-screen` key binding.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-full-screen-keyboard-shortcut/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-full-screen-keyboard-shortcut/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-full-screen-keyboard-shortcut" %}

## Prevent the editor from entering full screen

Entering and leaving full screen run the `enterFullScreen` and `exitFullScreen` commands. Cancel them in `beforeCommandExecute`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-prevent-editor-entering-full-screen/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-prevent-editor-entering-full-screen/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/full-screen-prevent-editor-entering-full-screen" %}

## See also

* [Resizable editor](./resizable-editor)
* [Events](../events)
