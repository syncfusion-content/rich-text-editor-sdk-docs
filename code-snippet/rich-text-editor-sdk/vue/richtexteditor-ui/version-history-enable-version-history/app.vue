<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :versionHistorySettings="versionHistorySettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, standardExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [standardExtension, versionHistoryExtension],
            versionHistorySettings: {
                storage: new IndexedDbVersionHistoryStorage('my-app'),
                documentId: 'article-42',
                user: { id: 'u1', name: 'Alex Morgan' }
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'VersionHistory'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
