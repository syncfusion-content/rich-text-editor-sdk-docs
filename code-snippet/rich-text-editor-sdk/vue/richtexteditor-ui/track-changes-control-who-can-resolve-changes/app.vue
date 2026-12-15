<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :trackChangesSettings="trackChangesSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, standardExtension, trackChangesExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const isReviewer = false;

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension, trackChangesExtension],
            trackChangesSettings: {
                user: { id: 'u1', name: 'Alex Morgan' },
                canResolve: (change, action) => action === 'accept' || isReviewer
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
