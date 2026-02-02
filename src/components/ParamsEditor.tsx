import { type FC, type ChangeEvent } from 'react';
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
}

interface ParamInputProps {
    param: Param;
    value: string;
    onChange: (paramId: number, value: string) => void;
}

const ParamInput: FC<ParamInputProps> = ({ param, value, onChange }) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onChange(param.id, e.target.value);
    };

    return (
        <div>
            <label
                htmlFor={`param-${param.id}`}
            >
                {param.name}
            </label>
            <input
                id={`param-${param.id}`}
                type="text"
                value={value}
                onChange={handleChange}
                aria-label={`Редактирование параметра ${param.name}`}
            />
        </div>
    );
};