import * as React from 'react';
import {
    RichTextEditorUIComponent, BeforeCommandExecuteEventArgs, CommandExecutedEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const beforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
    if (args.command === 'bold' && args.source === 'keyboard') {
        args.cancel = true;
    }
};

const commandExecuted = (args: CommandExecutedEventArgs) => {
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
