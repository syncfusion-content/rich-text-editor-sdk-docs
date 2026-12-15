<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :commentSettings="commentSettings">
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
            extensions: [standardExtension, commentsExtension],
            commentSettings: {
                user: { id: 'u1', name: 'Alex Morgan' },
                commentChange: (args) => {
                    console.log(args.action, args.threadId);
                }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
