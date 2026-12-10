<template>
    <form id="articleForm" action="/save" method="post">
        <ejs-richtexteditor-ui :htmlAttributes="{ name: 'article' }"
            :enableFormSupport="true"
            valueFormat="html"
            :value="value">
        </ejs-richtexteditor-ui>
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
    </form>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const value = '<p>Draft article</p>';
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
