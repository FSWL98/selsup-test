import { type FC, type ChangeEvent, useEffect, useState, useCallback, forwardRef, useImperativeHandle} from 'react';
import './styles.css';

export interface ParamValue {
    paramId: number;
    value: string;
}

export interface Model {
    paramValues: ParamValue[];
}

export interface Param {
    id: number;
    name: string;
    type: 'string';
}

interface ParamEditorProps {
    params: Param[];
    model: Model;
    onChange?: (model: Model) => void;
}

interface ParamInputProps  {
    param: Param;
    value: string;
    onChange: (paramId: number, value: string) => void;
}

export interface ParamEditorRef {
    getModel: () => Model;
}

const ParamInput: FC<ParamInputProps> = ({ param, value, onChange }) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onChange(param.id, e.target.value);
    };

    return (
        <div className='param-input'>
            <label
                className='param-input__label'
                htmlFor={`param-${param.id}`}
            >
                {param.name}
            </label>
            <input
                id={`param-${param.id}`}
                className='param-input__input'
                type="text"
                value={value}
                onChange={handleChange}
                aria-label={`Редактирование параметра ${param.name}`}
            />
        </div>
    );
};

export const ParamEditor = forwardRef<ParamEditorRef, ParamEditorProps>(
        ({
             params,
             model: initialModel,
             onChange
         },
         ref
    ) => {

    const [model, setModel] = useState<Model>(initialModel);

    const getParamValue = useCallback((paramId: number): string => {
        const paramValue = model.paramValues.find(pv => pv.paramId === paramId);
        return paramValue?.value || '';
    }, [model.paramValues]);

    const handleParamChange = useCallback((paramId: number, value: string) => {
        setModel(prevModel => {
            const newParamValues = [...prevModel.paramValues];
            const existingIndex = newParamValues.findIndex(pv => pv.paramId === paramId);

            if (existingIndex >= 0) {
                newParamValues[existingIndex] = { ...newParamValues[existingIndex], value };
            } else {
                newParamValues.push({ paramId, value });
            }

            const newModel = { ...prevModel, paramValues: newParamValues };

            if (onChange) {
                onChange(newModel);
            }

            return newModel;
        });
    }, [onChange]);

    useEffect(() => {
        setModel(initialModel);
    }, [initialModel]);

    const getModel = useCallback((): Model => {
        return { ...model };
    }, [model]);

    useImperativeHandle(ref, () => ({
        getModel
    }), [getModel]);

    return (
        <div className='params-editor'>
            <h2 className='params-editor__title'>Редактор параметров</h2>

            {params.length === 0 ? (
                <p className='params-editor__empty-text'>Нет параметров для редактирования</p>
            ) : (
                <div className='params-editor__container'>
                    {params.map(param => {
                        if (param.type === 'string') {
                            return (
                                <ParamInput
                                    key={param.id}
                                    param={param}
                                    value={getParamValue(param.id)}
                                    onChange={handleParamChange}
                                />
                            )
                        } else {
                            return null;
                        }
                    })}
                </div>
            )}
        </div>
    );
});

ParamEditor.displayName = 'ParamEditor';