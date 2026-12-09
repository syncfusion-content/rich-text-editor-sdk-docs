---
layout: post
title: Paste Cleanup in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to control the formatting, tags, and styles kept when users paste content into the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor paste cleanup, maui rte paste plain text, maui rte paste word content, PasteCleanupSettings, DeniedTags, AllowedStyles, KeepFormat.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Paste Cleanup in .NET MAUI Rich Text Editor

Content copied from web pages, Microsoft Word, or other applications often carries inline styles, CSS classes, and markup that does not belong in your document. The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) cleans this content before it inserts it. You configure the cleanup with the [PasteCleanupSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PasteCleanupSettings) property.

Use paste cleanup to:

* Keep the look of your document consistent when users paste from different sources.
* Remove Word-specific styles and unsafe markup from pasted HTML.
* Restrict pasted content to plain text, or remove specific tags such as tables or images.

## Key features

* Paste as plain text only.
* Keep or remove inline formatting such as bold, italic, links, and `span` styling.
* Remove tags that you do not want in the content, while keeping their text.
* Keep only the inline CSS properties that you allow.
* Remove scripts, event handler attributes, unsafe URLs, and Word markup on every paste that is not plain text.

## How paste cleanup works

When the user pastes, the editor reads the clipboard and chooses a path:

1. If the caret is inside a code block, the editor inserts the clipboard text as plain text. The cleanup settings do not apply.
2. If `PlainText` is `true`, or the clipboard has no HTML, the editor inserts plain text.
3. Otherwise, the editor cleans the pasted HTML with the rules described in the following sections, and then inserts the result.

## Getting started

Add the `richTextEditor` namespace and set `PasteCleanupSettings` on the editor. The following example inserts pasted content as plain text.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.PasteCleanupSettings>
        <richTextEditor:RichTextEditorPasteCleanupSettings PlainText="True" />
    </richTextEditor:SfRichTextEditor.PasteCleanupSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        PlainText = true
    }
};

{% endhighlight %}

{% endtabs %}

![.NET MAUI Rich Text Editor paste as plain text](images/paste-cleanup-plain-text.png)

## Configure paste cleanup

### Paste as plain text

Set [PlainText](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_PlainText) to `true` to discard all formatting. The editor converts pasted HTML to its text content. When `PlainText` is `true`, the `KeepFormat`, `DeniedTags`, and `AllowedStyles` properties have no effect.

Pasted text that contains line breaks is inserted as multiple lines. Text that is empty after trimming is ignored.

**Before (clipboard HTML):**

```html
<p>Hello <b>world</b></p>
```

**After (inserted text):**

```
Hello world
```

### Keep or remove formatting

[KeepFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_KeepFormat) decides whether inline formatting survives. The default is `true`.

When `KeepFormat` is `false`, the editor:

* Removes the `style` attribute from every element.
* Removes these inline formatting tags and keeps their content: `b`, `strong`, `i`, `em`, `u`, `s`, `strike`, `font`, `span`, `sub`, `sup`, `mark`, `a`, and `code`.
* Keeps block structure such as paragraphs, headings, lists, and tables.

Tags inside a `pre` element keep their formatting even when `KeepFormat` is `false`.

**Before (clipboard HTML):**

```html
<p><b style="color:red">Bold</b> and <a href="https://example.com">link</a></p>
```

**After (`KeepFormat="False"`):**

```html
<p>Bold and link</p>
```

When `KeepFormat` is `true`, the editor keeps the inline tags and filters the `style` attribute with `AllowedStyles`. It removes `span` and `font` elements that have no attributes left, because they add nothing to the content.

### Keep only allowed styles

[AllowedStyles](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_AllowedStyles) lists the CSS property names that the editor keeps in `style` attributes when `KeepFormat` is `true`. The editor removes every other property, including Microsoft Word-specific CSS properties (`mso-*`). If no allowed property remains, the editor removes the `style` attribute.

The default list is `font-weight`, `font-style`, `text-decoration`, and `text-transform`. Names are trimmed and compared in lowercase. Use full property names, for example `color`, not values.

**Before (clipboard HTML):**

```html
<p class="MsoNormal" style="color:red;font-weight:bold;mso-line-height-alt:12pt">Hello <span style="font-family:Arial">world</span></p>
```

**After (default settings):**

```html
<p style="font-weight:bold">Hello world</p>
```

The editor removes the `class` attribute, drops `color` and the (`mso-*`) property, and unwraps the `span` after its only style is removed.

To keep text color as well, add it to the list:

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"

<richTextEditor:SfRichTextEditor>
    <richTextEditor:SfRichTextEditor.PasteCleanupSettings>
        <richTextEditor:RichTextEditorPasteCleanupSettings>
            <richTextEditor:RichTextEditorPasteCleanupSettings.AllowedStyles>
                <x:Array Type="{x:Type x:String}">
                    <x:String>font-weight</x:String>
                    <x:String>font-style</x:String>
                    <x:String>text-decoration</x:String>
                    <x:String>color</x:String>
                </x:Array>
            </richTextEditor:RichTextEditorPasteCleanupSettings.AllowedStyles>
        </richTextEditor:RichTextEditorPasteCleanupSettings>
    </richTextEditor:SfRichTextEditor.PasteCleanupSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        AllowedStyles = new List<string> { "font-weight", "font-style", "text-decoration", "color" }
    }
};

{% endhighlight %}

{% endtabs %}

### Remove specific tags

[DeniedTags](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_DeniedTags) lists tag names that the editor removes from pasted content. Write names without angle brackets. Names are trimmed and compared in lowercase. The default list is empty.

The editor removes only the tag and keeps its content. For container tags, it also removes the structural tags inside, so the text remains:

| Denied tag | Structural tags removed with it |
|---|---|
| `table` | `caption`, `colgroup`, `col`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td` |
| `thead`, `tbody`, `tfoot` | `tr`, `th`, `td` |
| `tr` | `th`, `td` |
| `ul`, `ol` | `li` |
| `dl` | `dt`, `dd` |

Tags with no children, such as `img`, disappear completely.

**Before (clipboard HTML):**

```html
<table><tbody><tr><td>A</td><td>B</td></tr></tbody></table>
```

**After (`DeniedTags` contains `table`):**

```html
<p>AB</p>
```

The editor wraps loose text left at the top level in a paragraph.

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        DeniedTags = new List<string> { "table", "img" }
    }
};

{% endhighlight %}

{% endtabs %}

> **Note:** `DeniedTags` and `AllowedStyles` are read when you assign them. Assign a new list to apply a change. Calling `Add` on the existing list does not update the editor.

## Always-applied HTML cleanup

When the editor cleans pasted HTML (that is, `PlainText` is `false` and the clipboard has HTML), it also applies the following rules. You cannot turn them off.

* It reads only the part of the HTML between the `StartFragment` and `EndFragment` comments when the source adds them, such as Word and browsers.
* It removes these elements with their content: `script`, `style`, `meta`, `link`, `xml`, `object`, `embed`, `iframe`, `form`, `input`, `button`, `title`, and `head`. It also removes Word's `o:p` and `w:sdt` elements and all HTML comments.
* It removes `on*` event attributes and `srcdoc`.
* It removes `href`, `src`, and `action` values unless they start with `http:`, `https:`, `mailto:`, `tel:`, `#`, or `/`. An image can also use a `data:image/` URL of type `png`, `jpeg`, `gif`, `webp`, or `bmp`.
* It removes `id` and `class` attributes.
* It removes all `data-*` attributes except `data-type`, `data-item-type`, and `data-checked`.
* It removes `img` elements that have no `src`.
* It removes empty `span`, `p`, `b`, `i`, `u`, `strong`, `em`, and `figure` elements. It keeps an element that contains an `img` or `br`.
* It replaces non-breaking spaces (`&nbsp;`) with regular spaces.

**Before (clipboard HTML):**

```html
<p onclick="run()">Hi</p><script>run()</script>
```

**After:**

```html
<p>Hi</p>
```

## API reference

### SfRichTextEditor

* **PasteCleanupSettings** Type: `RichTextEditorPasteCleanupSettings` Default: a new `RichTextEditorPasteCleanupSettings` with its default values. Gets or sets the settings that control how pasted content is cleaned. The property is bindable.

### RichTextEditorPasteCleanupSettings

Namespace: `Syncfusion.Maui.RichTextEditor`. All properties are bindable.

* **PlainText** Type: `bool` Default: `false` Inserts pasted content as plain text. This takes precedence over `KeepFormat`.

* **KeepFormat** Type: `bool` Default: `true` Keeps supported inline formatting. When `false`, the editor removes styles, classes, and inline formatting tags and keeps the structure.

* **DeniedTags** Type: `IList<string>` Default: empty list. Tag names, without angle brackets and not case-sensitive, that the editor removes from pasted content.

* **AllowedStyles** Type: `IList<string>` Default: `font-weight`, `font-style`, `text-decoration`, `text-transform`. Inline CSS properties that the editor keeps when `KeepFormat` is `true`.

## Examples

### Strict cleanup for notes

This configuration keeps bold, italic, and underline, removes tables and images, and discards other styles.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.PasteCleanupSettings>
        <richTextEditor:RichTextEditorPasteCleanupSettings KeepFormat="True">
            <richTextEditor:RichTextEditorPasteCleanupSettings.DeniedTags>
                <x:Array Type="{x:Type x:String}">
                    <x:String>table</x:String>
                    <x:String>img</x:String>
                </x:Array>
            </richTextEditor:RichTextEditorPasteCleanupSettings.DeniedTags>
            <richTextEditor:RichTextEditorPasteCleanupSettings.AllowedStyles>
                <x:Array Type="{x:Type x:String}">
                    <x:String>font-weight</x:String>
                    <x:String>font-style</x:String>
                    <x:String>text-decoration</x:String>
                </x:Array>
            </richTextEditor:RichTextEditorPasteCleanupSettings.AllowedStyles>
        </richTextEditor:RichTextEditorPasteCleanupSettings>
    </richTextEditor:SfRichTextEditor.PasteCleanupSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        KeepFormat = true,
        DeniedTags = new List<string> { "table", "img" },
        AllowedStyles = new List<string> { "font-weight", "font-style", "text-decoration" }
    }
};

{% endhighlight %}

{% endtabs %}

### Change the setting at run time

Update the settings object when a user chooses a paste mode, for example from a switch. The editor sends the new values to the editor content immediately.

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

private void OnPlainTextSwitchToggled(object sender, ToggledEventArgs e)
{
    richTextEditor.PasteCleanupSettings.PlainText = e.Value;
}

{% endhighlight %}

{% endtabs %}

## Expected output

After you paste Word content with the default settings, the editor shows the text with bold, italic, underline, and capitalization kept. Fonts, colors, sizes, and Word classes do not carry over. With `PlainText="True"`, the editor shows only the text.

![.NET MAUI Rich Text Editor paste cleanup result](images/paste-cleanup-result.png)

## User experience notes and limitations

* Paste cleanup runs inside the editor content, so it works the same on Windows, Android, iOS, and macOS.
* The editor does not clean content that the user types, only content that the user pastes.
* Paste cleanup does not run when the editor is read-only.
* Pasting inside a code block always inserts plain text.
* The editor cleans the HTML, and then the editor inserts it. The editor can still change the result to fit the content types it supports.

## Best practices

* Use `PlainText="True"` for fields where only text is meaningful, such as comments and chat messages.
* Keep the default `AllowedStyles` for general documents. Add `color` or `font-size` only when your content requires them.
* Deny `table` and `img` when the output goes to a destination that does not support them.
* Test with content copied from Word and from a web page, because each source adds different markup.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization)
* [Code block](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/codeblock)
* [Image insertion](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/image-insertion)
