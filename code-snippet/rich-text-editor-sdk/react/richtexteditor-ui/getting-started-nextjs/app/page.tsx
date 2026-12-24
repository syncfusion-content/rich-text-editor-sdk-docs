'use client';
import { RichTextEditorUIComponent, basicExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

export default function Home() {
    return <RichTextEditorUIComponent extensions={[basicExtension]} />;
}
