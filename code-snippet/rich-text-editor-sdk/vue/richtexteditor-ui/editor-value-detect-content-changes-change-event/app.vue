<template>
    <ejs-richtexteditor-ui
        valueFormat="html"
        :saveInterval="2000"
        @change="onChange">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    methods: {
        onChange(args) {
            console.log(args.action, args.value);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
