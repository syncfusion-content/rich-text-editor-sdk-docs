<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :formatPainterSettings="formatPainterSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension],
            formatPainterSettings: {
                exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
            },
            toolbarSettings: { items: ['FormatPainter'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
