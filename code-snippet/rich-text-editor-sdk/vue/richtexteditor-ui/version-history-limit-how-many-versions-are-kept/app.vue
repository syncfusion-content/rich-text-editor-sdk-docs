<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :versionHistorySettings="versionHistorySettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension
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
                autoSnapshot: { debounceMs: 5000 },
                retention: { enable: true, maxCount: 50 }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
