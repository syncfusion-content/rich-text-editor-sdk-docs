<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @formatPainterStateChange="onFormatPainterStateChange">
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
            extensions: [standardExtension]
        };
    },
    methods: {
        onFormatPainterStateChange(args) {
            console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
