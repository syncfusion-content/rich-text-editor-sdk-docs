<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, importExportExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, importExportExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'exportHtml') {
                args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
            }
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
