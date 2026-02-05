import { createRef } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ParamEditor, Model, Param, ParamEditorRef, ParamValue } from './ParamsEditor';

const mockParams: Param[] = [
    { id: 1, name: 'Назначение', type: 'string' },
    { id: 2, name: 'Длина', type: 'string' },
    { id: 3, name: 'Ширина', type: 'string' },
];

const initialModel: Model = {
    paramValues: [
        { paramId: 1, value: 'повседневное' },
        { paramId: 2, value: 'макси' },
        { paramId: 3, value: '' }
    ],
};

describe('ParamEditor', () => {
    test('отображает все параметры из props', () => {
        render(<ParamEditor params={mockParams} model={initialModel} />);

        expect(screen.getByLabelText('Назначение'));
        expect(screen.getByLabelText('Длина'));
        expect(screen.getByLabelText('Ширина'));
    });

    test('инициализирует значения из model.paramValues', () => {
        render(<ParamEditor params={mockParams} model={initialModel} />);

        const nameInput = screen.getByLabelText('Назначение') as HTMLInputElement;
        const lengthInput = screen.getByLabelText('Длина') as HTMLInputElement;
        const widthInput = screen.getByLabelText('Ширина') as HTMLInputElement;

        expect(nameInput.value).toBe('повседневное');
        expect(lengthInput.value).toBe('макси');
        expect(widthInput.value).toBe('');
    });

    test('корректно обновляет значения параметров', async () => {
        const handleChange = jest.fn();

        render(
            <ParamEditor
                params={mockParams}
                model={initialModel}
                onChange={handleChange}
            />
        );

        const nameInput = screen.getByLabelText('Назначение');
        const widthInput = screen.getByLabelText('Ширина');

        fireEvent.change(nameInput, { target: { value: 'Новое название' } });

        await waitFor(() => {
            expect(handleChange).toHaveBeenCalled();
        });

        const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1][0];
        const updatedNameParam = lastCall.paramValues.find((param: ParamValue) => param.paramId === 1);
        expect(updatedNameParam?.value).toBe('Новое название');

        fireEvent.change(widthInput, { target: { value: '50' } });

        await waitFor(() => {
            expect(handleChange).toHaveBeenCalledTimes(2);
        });

        const lastCall2 = handleChange.mock.calls[handleChange.mock.calls.length - 1][0];
        const widthParam = lastCall2.paramValues.find((param: ParamValue) => param.paramId === 3);
        expect(widthParam?.value).toBe('50');
    });

    test('getModel возвращает полную модель', () => {
        const ref = createRef<ParamEditorRef>();

        const handleChange = jest.fn();

        const TestComponent = () => {
            return (
                <ParamEditor
                    params={mockParams}
                    model={initialModel}
                    onChange={handleChange}
                    ref={ref}
                />
            );
        };

        render(
            TestComponent()
        );

        const initialModelFromRef = ref.current?.getModel();

        expect(initialModelFromRef).toBeDefined();
        expect(initialModelFromRef).toHaveProperty('paramValues');
        expect(initialModelFromRef?.paramValues[0].value).toEqual('повседневное');
        expect(initialModelFromRef?.paramValues).toHaveLength(3);

        const nameInput = screen.getByLabelText('Назначение');
        fireEvent.change(nameInput, { target: { value: 'Измененное значение' } });

        const updatedModel = ref.current?.getModel();

        expect(updatedModel).toBeDefined();
        expect(updatedModel).toHaveProperty('paramValues');
        expect(updatedModel?.paramValues[0].value).toEqual('Измененное значение');
    });

    test('обновляется при изменении initial model', () => {
        const { rerender } = render(
            <ParamEditor params={mockParams} model={initialModel} />
        );

        const nameInput = screen.getByLabelText('Назначение') as HTMLInputElement;
        expect(nameInput.value).toBe('повседневное');

        const updatedModel: Model = {
            paramValues: [
                { paramId: 1, value: 'уникальное' },
                { paramId: 2, value: '200' },
            ],
        };

        rerender(<ParamEditor params={mockParams} model={updatedModel} />);

        expect(nameInput.value).toBe('уникальное');
    });
});