---
layout: post
title: Resizable Editor in React Modern Rich Text Editor | Syncfusion
description: Learn how to let users resize the React Modern Rich Text Editor, set the resize direction and size limits, and handle resize events.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Resizable Editor in React Modern Rich Text Editor

Load `resizeExtension` to show a resize handle that lets users drag the editor to a new size. The extension is part of `standardExtension`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./basic-setup#prerequisites).

## Enable editor resizing

The following sample loads `resizeExtension`. Drag the resize handle to change the editor's height; vertical is the default direction.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-enable-editor-resizing/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-enable-editor-resizing/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-enable-editor-resizing" %}

## Set the resize direction

`resizeSettings.direction` sets which way the editor can be resized: `'vertical'` (default), `'horizontal'` or `'both'`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-resize-direction/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-resize-direction/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-resize-direction" %}

## Set the minimum and maximum editor size

Use `minWidth`, `maxWidth`, `minHeight` and `maxHeight` to limit how far the editor can be resized. Each accepts a number in pixels or a CSS size string.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-minimum-maximum-editor-size/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-minimum-maximum-editor-size/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-set-minimum-maximum-editor-size" %}

## Handle editor resize events

| Event | Raised | Arguments |
| --- | --- | --- |
| `resizeStart` | When the user starts resizing. Set `args.cancel` to `true` to stop the resize | `element`, `width`, `height`, `cancel` |
| `resizing` | Continuously while the user drags | `element`, `width`, `height`, `originalWidth`, `originalHeight` |
| `resizeStop` | After the user finishes resizing | `element`, `width`, `height`, `originalWidth`, `originalHeight` |

`width` and `height` are the current size in pixels; `originalWidth` and `originalHeight` are the size when the resize started.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-handle-editor-resize-events/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-handle-editor-resize-events/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/resizable-editor-handle-editor-resize-events" %}

N> The same events are raised when the user resizes an image or a video in the editor.

## See also

* [Full-screen mode](./full-screen)
* [Basic setup](./basic-setup)
