<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeSidebarOpen="onBeforeSidebarOpen">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension, commentsExtension]
        };
    },
    methods: {
        onBeforeSidebarOpen(args) {
            console.log(`Opening ${args.panelId} in ${args.mode} layout`);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
