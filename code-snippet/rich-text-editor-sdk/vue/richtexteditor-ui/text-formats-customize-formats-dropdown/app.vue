<template>
    <ejs-richtexteditor-ui
        :format="format"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            format: {
                width: '140px',
                items: [
                    { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
                    { id: 'Heading 1', text: 'Title', command: 'heading1' },
                    { id: 'Heading 2', text: 'Section', command: 'heading2' }
                ]
            },
            toolbarSettings: { items: ['Formats'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
