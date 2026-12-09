---
layout: post
title: AI Assistant in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn here how to integrate an AI service with the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) AI Assistant to improve, shorten, summarize, translate and generate content.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor ai assistant, maui rte ai commands, maui rte ai query, AIAssistantSettings, RequestCommand, AssistItems, maui rte summarize translate, maui rte rewrite content.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# AI Assistant in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) includes an AI Assistant panel. The panel lets users improve, shorten, elaborate, summarize, proofread, restyle and translate their content, or send a free-form prompt, and then insert the AI response back into the document.

The editor does not call an AI service itself. It builds the request, shows the conversation, and raises a command in your application. Your application calls the AI service of your choice and adds the response to the conversation. This keeps your API keys, model choice and network code in your own app.

Common scenarios:

* Rewrite a selected paragraph in a different tone or style.
* Summarize or shorten a long document.
* Correct grammar and spelling.
* Translate content into another language.
* Generate new content from a free-form prompt.

## Key features

* **AICommands** toolbar item: a dropdown with eight predefined actions.
* **AIQuery** toolbar item: opens the assistant with an empty conversation for a free-form prompt.
* Suggestion cards for Change Tone, Change Style and Translate.
* Selection-aware: the actions work on the selected text, or on the whole document when nothing is selected.
* Response actions: Retry, Copy and Insert.
* Application-owned AI integration through `RequestCommand` and `ItemRetryCommand`.
* Public methods to replace the selection or insert text at the cursor.

## How the AI Assistant works

1. The user picks an action in the **AICommands** dropdown, or taps **AIQuery**.
2. The editor opens the AI Assistant panel and reads the source content: the selected text, or the whole document as plain text when nothing is selected.
3. For Improve Content, Shorten, Elaborate, Summarize and Check Grammar & Spelling, the editor sends the request immediately. For Change Tone, Change Style and Translate, the panel shows suggestion cards and sends the request after the user picks one.
4. The editor adds a request item to the `AssistItems` collection and runs `RequestCommand` with that item as the parameter.
   * `Text` of the request item holds the instruction, for example "Summarize the following content in a concise and clear way:".
   * `Data` of the request item holds the source content as a string.
5. Your command calls the AI service and adds a response item to the same `AssistItems` collection.
6. The panel shows the response. The user can copy it, retry it, or insert it into the editor.

When the user closes the panel, the editor clears the conversation. Each session starts with an empty conversation.

## Prerequisites

The AI Assistant panel uses the Syncfusion® .NET MAUI AI AssistView control. The `AssistItems` collection holds `IAssistItem` objects from the `Syncfusion.Maui.AIAssistView` namespace, so your project needs access to that namespace.

## Getting started

Add the following namespaces. The XAML examples use the `richTextEditor` prefix.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.AIAssistView;
using Syncfusion.Maui.RichTextEditor;
{% endhighlight %}

{% endtabs %}

The minimum setup has three parts: add the `AICommands` and `AIQuery` toolbar items, set `AIAssistantSettings`, and handle `RequestCommand` in your view model.

## Configuration step by step

### Step 1: Add the AI toolbar items

Add `AICommands` and `AIQuery` to the [ToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToolbarItems) collection. Both items are available through `RichTextToolbarOptions`.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="AICommands" />
        <richTextEditor:RichTextToolbarItem Type="AIQuery" />
        <richTextEditor:RichTextToolbarItem Type="Separator" />
        <richTextEditor:RichTextToolbarItem Type="Bold" />
        <richTextEditor:RichTextToolbarItem Type="Italic" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AICommands });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AIQuery });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Separator });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Bold });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Italic });
{% endhighlight %}

{% endtabs %}

For more information about the toolbar, see [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar).

### Step 2: Bind the AI Assistant settings

Set the [AIAssistantSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AIAssistantSettings) property to a `RichTextEditorAIAssistantSettings` object. Bind its `AssistItems`, `RequestCommand` and `ItemRetryCommand` properties to your view model.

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
richTextEditor.AIAssistantSettings = new RichTextEditorAIAssistantSettings
{
    AssistItems = viewModel.AssistItems,
    RequestCommand = viewModel.RequestCommand,
    ItemRetryCommand = viewModel.RetryCommand
};
{% endhighlight %}

{% endtabs %}

The settings object receives the `BindingContext` of the editor, so `{Binding ...}` expressions on its properties resolve against the same view model as the editor.

### Step 3: Handle the request in the view model

The command parameter is the request item. Read the instruction from `Text` and the source content from `Data`, call your AI service, and add the response to `AssistItems`. Set `IsRequested` to `false` and `RequestItem` to the request item on the response so Retry can find the original prompt.

{% tabs %}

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
        if (requestItem == null)
        {
            return;
        }

        // The instruction is in Text. The selected text or document is in Data.
        string prompt = $"{requestItem.Text}\n{requestItem.Data as string}";

        // Replace this call with your own AI service.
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
        // Call Azure OpenAI, OpenAI or any other service and return the text.
        throw new NotImplementedException();
    }
}
{% endhighlight %}

{% endtabs %}

> **Note:** Read the credentials for your AI service from an environment variable or a secret store. Do not store keys in source code.

## API reference

### SfRichTextEditor

* [AIAssistantSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AIAssistantSettings) `RichTextEditorAIAssistantSettings?`: Holds the conversation and the commands that connect the AI Assistant to your application. Bindable property. Default: a new `RichTextEditorAIAssistantSettings` instance. When you set it to `null`, the assistant runs with no conversation and no commands.
* [ReplaceSelectionAsync(string content)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ReplaceSelectionAsync_System_String_) `Task<bool>`: Replaces the selected text with plain text. When nothing is selected, it inserts the text at the cursor. The change takes part in undo and redo. Returns `true` when the content was applied, and `false` when the editor is not initialized or is disposed.
* [InsertAtCursorAsync(string content)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertAtCursorAsync_System_String_) `Task<bool>`: Inserts plain text at the cursor position. The change takes part in undo and redo. Returns `true` when the content was inserted.

Both methods accept plain text only. They do not parse HTML.

### RichTextEditorAIAssistantSettings

| Property | Type | Default | Description |
|---|---|---|---|
| `AssistItems` | `ObservableCollection<IAssistItem>?` | `null` | The conversation. The editor adds the request items. Your application adds the response items. The binding mode is two-way. |
| `RequestCommand` | `ICommand?` | `null` | Runs when a request is sent. The parameter is the request item. |
| `ItemRetryCommand` | `ICommand?` | `null` | Runs when the user taps Retry on a response. The parameter is the response item. Use its `RequestItem` to find the original request. |
| `StopRespondingCommand` | `ICommand?` | `null` | Passed to the assistant view as the command that stops an in-flight request. |

All four properties are bindable.

> **Note:** `AssistItems` is `null` by default. If it is still `null` when the user sends a request, the editor falls back to the collection of the assistant view. Bind your own collection so that your command and the panel use the same list.

### Request item

The request item is an `AssistItem` from the `Syncfusion.Maui.AIAssistView` namespace. The editor sets these members:

| Member | Value |
|---|---|
| `Text` | The instruction, or the prompt the user typed. |
| `IsRequested` | `true`. |
| `Data` | A `string` with the attached context. For predefined actions, it is the selected text, or the plain text of the document. It is empty when no context is attached. |

### Toolbar items

| `RichTextToolbarOptions` value | Description |
|---|---|
| `AICommands` | A dropdown with the eight predefined actions. |
| `AIQuery` | A button that opens the assistant with an empty conversation. |

### Predefined actions

The `AICommands` dropdown lists these actions in this order. The action list and the instructions are fixed and are not configurable.

| Action | Behavior |
|---|---|
| Improve Content | Sends the request immediately. Improves clarity, coherence and quality. |
| Shorten | Sends the request immediately. Shortens the content and keeps the core message. |
| Elaborate | Sends the request immediately. Adds detail and explanation. |
| Summarize | Sends the request immediately. Produces a concise summary. |
| Check Grammar & Spelling | Sends the request immediately. Corrects grammar and spelling. |
| Change Tone | Shows suggestion cards: Professional, Casual, Direct, Friendly, Inspirational. |
| Change Style | Shows suggestion cards: Business, Legal, Journalistic, Academic. |
| Translate | Shows suggestion cards: English, German, French, Spanish, Japanese, Hindi, Arabic. |

## Conversation workflow

### Direct actions

When the user picks Improve Content, Shorten, Elaborate, Summarize or Check Grammar & Spelling, the panel opens and the request is sent without further input. The request item appears in the conversation, and the response appears after your command adds it.

### Suggestion actions

When the user picks Change Tone, Change Style or Translate, the panel opens with suggestion cards. The request is sent when the user selects a card.

### Free-form prompts

When the user taps **AIQuery**, the panel opens with an empty conversation and these suggestion cards: "Summarize this page", "Translate this page", "Analyze for insights" and "Create a task tracker". Selecting a card fills the prompt box. The user can edit the text and then send it.

For a free-form prompt, the `Data` of the request item holds only the contexts that the user attached with the add-context button of the prompt box. It is an empty string when none is attached.

### Response actions

Each response shows these actions:

* **Retry**: runs `ItemRetryCommand` with the response item.
* **Copy**: copies the response text to the clipboard.
* **Insert**: writes the response into the editor. It replaces the text that was selected when the panel opened. When nothing was selected, it inserts the text at the cursor.

The user can also edit a previous request. The edit action copies the request text back into the prompt box.

## Examples

### Basic example

This example shows the editor with the AI toolbar items and the bound settings.

{% tabs %}

{% highlight xaml %}
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
             x:Class="AIAssistantSample.MainPage">

    <richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                     TValue="HTML"
                                     ShowToolbar="True"
                                     Value="{Binding InputText}">
        <richTextEditor:SfRichTextEditor.ToolbarItems>
            <richTextEditor:RichTextToolbarItem Type="AICommands" />
            <richTextEditor:RichTextToolbarItem Type="AIQuery" />
            <richTextEditor:RichTextToolbarItem Type="Separator" />
            <richTextEditor:RichTextToolbarItem Type="Bold" />
            <richTextEditor:RichTextToolbarItem Type="Italic" />
            <richTextEditor:RichTextToolbarItem Type="Underline" />
            <richTextEditor:RichTextToolbarItem Type="Undo" />
            <richTextEditor:RichTextToolbarItem Type="Redo" />
        </richTextEditor:SfRichTextEditor.ToolbarItems>

        <richTextEditor:SfRichTextEditor.AIAssistantSettings>
            <richTextEditor:RichTextEditorAIAssistantSettings
                AssistItems="{Binding AssistItems}"
                RequestCommand="{Binding RequestCommand}"
                ItemRetryCommand="{Binding RetryCommand}" />
        </richTextEditor:SfRichTextEditor.AIAssistantSettings>
    </richTextEditor:SfRichTextEditor>
</ContentPage>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        BindingContext = new AIAssistantViewModel();
    }
}
{% endhighlight %}

{% endtabs %}

Add `public string InputText { get; set; }` to the view model from Step 3 to supply the initial HTML content.

### Create the editor in code

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

var viewModel = new AIAssistantViewModel();

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    AIAssistantSettings = new RichTextEditorAIAssistantSettings
    {
        AssistItems = viewModel.AssistItems,
        RequestCommand = viewModel.RequestCommand,
        ItemRetryCommand = viewModel.RetryCommand
    }
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AICommands });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.AIQuery });

Content = richTextEditor;
{% endhighlight %}

{% endtabs %}

### Customize the prompt sent to the service

Because your command builds the final prompt, you can add instructions to every request. This example adds a system-style instruction and keeps the editor formatting out of the response.

{% tabs %}

{% highlight c# %}
private async void OnRequest(AssistItem? requestItem)
{
    if (requestItem == null)
    {
        return;
    }

    string content = requestItem.Data as string ?? string.Empty;
    string prompt =
        "Reply with plain text only. Do not add explanations.\n" +
        $"{requestItem.Text}\n{content}";

    string response = await GetAIResponseAsync(prompt);

    AssistItems.Add(new AssistItem
    {
        Text = response,
        IsRequested = false,
        RequestItem = requestItem
    });
}
{% endhighlight %}

{% endtabs %}

### Insert text from your own UI

Use `ReplaceSelectionAsync` and `InsertAtCursorAsync` when you want to apply AI output from your own button instead of the Insert action of the panel.

{% tabs %}

{% highlight c# %}
bool replaced = await richTextEditor.ReplaceSelectionAsync("Rewritten text from the AI service.");

bool inserted = await richTextEditor.InsertAtCursorAsync("Text added at the cursor.");
{% endhighlight %}

{% endtabs %}

## Expected output

The toolbar shows an AI icon with a dropdown arrow for **AICommands**, and a separate **AIQuery** button. Picking an action opens the AI Assistant panel with a header, the conversation, a prompt box with an add-context button and a send button, and the disclaimer "AI can make mistake. Review before inserting." After your command adds a response, the response shows Retry, Copy and Insert actions.

![.NET MAUI Rich Text Editor AI Assistant panel](images/ai-assistant-panel.png)

Choosing Change Tone, Change Style or Translate shows suggestion cards before the request is sent.

![.NET MAUI Rich Text Editor AI Assistant suggestions](images/ai-assistant-suggestions.png)

## User experience notes and limitations

* The panel is a popup. On Windows and macOS (Mac Catalyst) it is 400 pixels wide, as tall as the editor, and opens to the right of the editor. On Android and iOS it opens in full screen.
* On Windows and macOS (Mac Catalyst), the assistant view hides its own toolbar and uses a conversation drawer. On Android and iOS, it shows the toolbar.
* On Android and iOS, the **AICommands** item opens a picker with **OK** and **Cancel** buttons. On Windows and macOS it opens a dropdown.
* The popup size, the header text, the disclaimer text, the suggestion texts and the instructions of the predefined actions are fixed. They are not public settings.
* The set of predefined actions is fixed. You cannot add, remove or rename actions.
* Closing the panel clears the conversation. Reopening it starts a new session.
* Insert, `ReplaceSelectionAsync` and `InsertAtCursorAsync` write plain text. Formatting in the AI response, such as Markdown or HTML, appears as literal characters.
* The `Data` of a request carries text. The editor does not send HTML or inline formatting to your command.
* If you do not set `RequestCommand`, a request adds a request item to the conversation and nothing else happens.

## Accessibility

The **AICommands** toolbar item and its icon have semantic descriptions. The add-context button in the prompt box has the semantic description "Add context".

## Best practices

* Keep your AI service call in the view model. Do not call the service from page code-behind.
* Add the response item to `AssistItems` on the main thread. If your service call completes on another thread, marshal the add operation with `MainThread.BeginInvokeOnMainThread`.
* Handle errors in your command, and add a response item with a short message when the call fails. Without a response item, the user sees no result.
* Set `RequestItem` on each response so Retry works.
* Keep the context length within the limit of your AI model. Large documents can exceed it when no text is selected.
* Show the response before you modify the document. Users insert the response only when they accept it.
* Do not store API keys in the app. Read them from a secure source.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [Advanced Features](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/advanced-features)
* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization)
* [Localization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/localization)
