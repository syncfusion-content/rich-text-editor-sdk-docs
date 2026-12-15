import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, counterExtension, CounterSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const counterSettings: CounterSettingsModel = {
    characters: { limit: 500, autoTrim: true },
    words: { limit: 100 }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, counterExtension]}
            counterSettings={counterSettings}
        />
    );
}

export default App;
