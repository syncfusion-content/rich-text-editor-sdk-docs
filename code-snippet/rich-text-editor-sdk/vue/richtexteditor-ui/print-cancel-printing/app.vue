<template>
    <ejs-richtexteditor-ui
        ref="editor"
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, printExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, printExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'print' && this.$refs.editor.ej2Instances.getText().trim() === '') {
                args.cancel = true;
            }
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
