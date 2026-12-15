<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :fontSize="fontSize"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, fontSizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, fontSizeExtension],
            fontSize: {
                width: '80px',
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: '12', value: '12px' },
                    { text: '16', value: '16px' },
                    { text: '20', value: '20px' },
                    { text: '32', value: '32px' }
                ]
            },
            toolbarSettings: { items: ['FontSize'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
