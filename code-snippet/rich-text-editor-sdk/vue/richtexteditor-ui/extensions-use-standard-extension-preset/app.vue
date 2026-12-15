<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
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
            toolbarSettings: {
                items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', 'NumberFormatList', 'BulletFormatList', '|',
                    'Link', 'Image', 'Video', 'Table', 'CodeBlock', '|', 'FindReplace', 'SourceCode', 'FullScreen']
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
