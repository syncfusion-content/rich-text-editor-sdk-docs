<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :commentSettings="commentSettings"
        :sidebarSettings="sidebarSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, standardExtension, commentsExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension, commentsExtension],
            commentSettings: { user: { id: 'u1', name: 'Alex' } },
            sidebarSettings: { position: 'Right', type: 'Auto', width: '320px' },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
