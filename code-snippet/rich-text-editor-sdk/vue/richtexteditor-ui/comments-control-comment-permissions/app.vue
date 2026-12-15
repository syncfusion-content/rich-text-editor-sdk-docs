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

const currentUser = { id: 'u1', name: 'Alex Morgan' };

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension, commentsExtension],
            commentSettings: {
                user: currentUser,
                canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
