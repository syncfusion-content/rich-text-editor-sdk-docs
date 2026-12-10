import * as React from 'react';
import {
    RichTextEditorUIComponent, SelectionChangedEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const selectionChanged = (args: SelectionChangedEventArgs) => {
    if (!args.empty) {
        console.log(`Selected: "${args.text}" (${args.from}-${args.to})`);
    }
};

function App() {
    return (
        <RichTextEditorUIComponent selectionChanged={selectionChanged} />
    );
}

export default App;
