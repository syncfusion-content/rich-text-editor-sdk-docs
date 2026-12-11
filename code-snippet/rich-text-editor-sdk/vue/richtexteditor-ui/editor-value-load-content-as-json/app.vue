<template>
    <ejs-richtexteditor-ui valueFormat="json" :value="value"></ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent, EditorDocument } from '@syncfusion/ej2-vue-richtexteditor-ui';

const content = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    marks: [],
    children: [
        { type: 'heading', attrs: { level: 2 }, children: [{ type: 'text', text: 'Release notes' }] },
        {
            type: 'paragraph',
            children: [
                { type: 'text', text: 'The editor stores content as a ' },
                { type: 'text', text: 'JSON document', marks: [{ type: 'bold' }] },
                { type: 'text', text: '.' }
            ]
        }
    ]
};

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            value: content
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
