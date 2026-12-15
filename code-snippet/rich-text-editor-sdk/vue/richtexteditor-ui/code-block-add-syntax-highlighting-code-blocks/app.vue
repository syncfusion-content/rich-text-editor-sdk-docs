<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :codeBlockSettings="codeBlockSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, codeBlockExtension],
            codeBlockSettings: {
                languages: codeBlockList,
                languageChange: (args) => {
                    console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
                }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
