---
layout: post
title: AI Assistant in .NET MAUI Rich Text Editor control | Syncfusion®
description: Learn here how to integrate an AI service with the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor).
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# AI Assistant in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) includes an AI Assistant panel. Users can improve, shorten, elaborate, summarize, proofread, restyle and translate content, or send a free-form prompt, and then insert the response into the document.

The editor does not call an AI service. It builds the request and raises [RequestCommand](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorAIAssistantSettings_RequestCommand). Your application calls the AI service and adds the response to the conversation.

> **Note:** The AI Assistant panel uses the Syncfusion® .NET MAUI AI AssistView control. `AssistItems` holds `IAssistItem` objects from the `Syncfusion.Maui.AIAssistView` namespace.

## Add the AI toolbar items

Add `AICommands` and `AIQuery` to the [ToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToolbarItems) collection.

* **AICommands** Dropdown with eight predefined actions: Improve Content, Shorten, Elaborate, Summarize, Check Grammar & Spelling, Change Tone, Change Style and Translate. The actions work on the selected text, or on the whole document when nothing is selected.
* **AIQuery** Button that opens the assistant with an empty conversation for a free-form prompt.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="AICommands" />
        <richTextEditor:RichTextToolbarItem Type="AIQuery" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor { ShowToolbar = true };
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AICommands });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AIQuery });

{% endhighlight %}

{% endtabs %}

![.NET MAUI Rich Text Editor AI Assistant panel](images/ai-assistant-panel.png)

## AI Assistant Settings

Set the [AIAssistantSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AIAssistantSettings) property of `SfRichTextEditor` to a [RichTextEditorAIAssistantSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html) object. All its properties are bindable.

* **[AssistItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorAIAssistantSettings_AssistItems)** `ObservableCollection<IAssistItem>?` Default: `null`. Represents the conversation items displayed in the AI assistant. The editor adds request items, and your application adds response items. If it is `null` when a request is sent, the editor uses the assistant view's collection.
* **[RequestCommand](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorAIAssistantSettings_RequestCommand)** `ICommand?` Default: `null`. Runs when a request is sent. The parameter is the request item.
* **[ItemRetryCommand](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorAIAssistantSettings_ItemRetryCommand)** `ICommand?` Default: `null`. Runs when the user taps Retry. The parameter is the response item. Use its `RequestItem` to find the original request.
* **[StopRespondingCommand](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorAIAssistantSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorAIAssistantSettings_StopRespondingCommand)** `ICommand?` Default: `null`. Passed to the assistant view as the command that stops an in-flight request.

The request item is an `AssistItem`. `Text` holds the instruction or the typed prompt, `IsRequested` is `true`, and `Data` is a `string` with the selected text or the document plain text.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.AIAssistantSettings>
        <richTextEditor:RichTextEditorAIAssistantSettings
            AssistItems="{Binding AssistItems}"
            RequestCommand="{Binding RequestCommand}"
            ItemRetryCommand="{Binding RetryCommand}" />
    </richTextEditor:SfRichTextEditor.AIAssistantSettings>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.AIAssistView;
using System.Collections.ObjectModel;
using System.Windows.Input;

public class AIAssistantViewModel
{
    public ObservableCollection<IAssistItem> AssistItems { get; set; } = new ObservableCollection<IAssistItem>();
    public ICommand RequestCommand { get; set; }
    public ICommand RetryCommand { get; set; }

    public AIAssistantViewModel()
    {
        RequestCommand = new Command<AssistItem>(OnRequest);
        RetryCommand = new Command<AssistItem>(OnRetry);
    }

    private async void OnRequest(AssistItem? requestItem)
    {
        if (requestItem == null) return;

        string prompt = $"{requestItem.Text}\n{requestItem.Data as string}";
        string response = await GetAIResponseAsync(prompt);

        AssistItems.Add(new AssistItem
        {
            Text = response,
            IsRequested = false,
            RequestItem = requestItem
        });
    }

    private void OnRetry(AssistItem? responseItem)
    {
        if (responseItem?.RequestItem is AssistItem requestItem)
        {
            OnRequest(requestItem);
        }
    }

    private Task<string> GetAIResponseAsync(string prompt)
    {
        // Call your AI service and return the text.
    }
}
{% endhighlight %}

{% endtabs %}

> **Note:** The selected text or document content is passed to your command. Your application decides whether it leaves the device. Read AI service credentials from an environment variable or a secret store, not from source code.

## Insert text from code

Use these methods of `SfRichTextEditor` to apply AI output from your own UI. Both accept plain text only and take part in undo and redo.

* **[ReplaceSelectionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ReplaceSelectionAsync_System_String_)(string content)** `Task<bool>`: Replaces the selected text. When nothing is selected, it inserts the text at the cursor. Returns `false` when the editor is not initialized or is disposed.
* **[InsertAtCursorAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertAtCursorAsync_System_String_)(string content)** `Task<bool>`: Inserts text at the cursor.

{% tabs %}

{% highlight c# %}
bool replaced = await richTextEditor.ReplaceSelectionAsync("Rewritten text from the AI service.");
bool inserted = await richTextEditor.InsertAtCursorAsync("Text added at the cursor.");
{% endhighlight %}

{% endtabs %}
