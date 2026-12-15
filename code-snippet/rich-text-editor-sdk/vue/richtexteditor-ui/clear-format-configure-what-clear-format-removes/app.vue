<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :clearFormatSettings="clearFormatSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, clearFormatExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, clearFormatExtension],
            clearFormatSettings: { clearInlineFormat: true, clearBlockFormat: true },
            toolbarSettings: { items: ['Formats', 'Bold', '|', 'ClearFormat'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
