import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const beforeCommandExecute = (args) => {
    if (args.command === 'bold' && args.source === 'keyboard') {
        args.cancel = true;
    }
};

const commandExecuted = (args) => {
    console.log(`${args.command}: ${args.status}`);
};

function App() {
    return (
        <RichTextEditorUIComponent
            beforeCommandExecute={beforeCommandExecute}
            commandExecuted={commandExecuted}
        />
    );
}

export default App;
