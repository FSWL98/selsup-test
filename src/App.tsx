import { useRef } from 'react';
import { ParamEditor, type Model, type Param, type ParamEditorRef } from './components/ParamsEditor.tsx';

function App() {
    const editorRef = useRef<ParamEditorRef>(null);

    const params: Param[] = [
        { id: 1, name: 'Назначение', type: 'string' },
        { id: 2, name: 'Длина', type: 'string' },
    ];

    const initialModel: Model = {
        paramValues: [
            { paramId: 1, value: 'повседневное' },
            { paramId: 2, value: 'макси' },
        ],
    };

    const handleSave = () => {
        if (editorRef.current) {
            const model = editorRef.current.getModel();
            console.log('Сохраненная модель:', model);
        }
    };

    return (
        <div>
            <ParamEditor
                ref={editorRef}
                params={params}
                model={initialModel}
            />

            <button onClick={handleSave} style={{ marginLeft: '16px' }}>
                Сохранить модель
            </button>
        </div>
    );
}

export default App;