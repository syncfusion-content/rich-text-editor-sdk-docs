<template>
    <ejs-richtexteditor-ui
        locale="en-US"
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
import { L10n } from '@syncfusion/ej2-base';

L10n.load({
    'en-US': {
        'richtexteditor-ui': {
            'aiAssist': 'Ask our assistant',
            'aiPromptPlaceholder': 'Ask about this article'
        }
    }
});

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
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
