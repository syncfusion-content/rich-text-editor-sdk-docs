<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, aiAssistExtension],
            aiAssistSettings: {
                provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
                promptSuggestions: [
                    'Summarize the selected text in three bullet points',
                    'Check this document for passive voice',
                    'Draft a short meeting agenda from these notes'
                ]
            },
            toolbarSettings: { items: ['AIAssist'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
