import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, counterExtension, CounterSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const counterSettings: CounterSettingsModel = { words: { enable: false } };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, counterExtension]}
            counterSettings={counterSettings}
        />
    );
}

export default App;
