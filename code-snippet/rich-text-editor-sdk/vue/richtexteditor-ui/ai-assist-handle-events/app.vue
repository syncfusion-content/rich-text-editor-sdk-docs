<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :aiAssistSettings="aiAssistSettings"
        :toolbarSettings="toolbarSettings"
        @beforeAIPromptSend="onBeforeAIPromptSend"
        @aiResponseError="onAIResponseError">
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
                provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
            },
            toolbarSettings: { items: ['AIAssist'] }
        };
    },
    methods: {
        onBeforeAIPromptSend(args) {
            console.log('Prompt sent: ' + args.prompt);
        },
        onAIResponseError(args) {
            console.log('Response failed for prompt: ' + args.prompt);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
