<template>
  <div>
      <ejs-richtexteditor-ui id="editorA"></ejs-richtexteditor-ui>
    <br />
      <ejs-richtexteditor-ui id="editorB" :extensions="extensionsB"></ejs-richtexteditor-ui>
  </div>
</template>

<script>
import { RichTextEditorUIComponent, basicExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensionsB: [basicExtension]
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
