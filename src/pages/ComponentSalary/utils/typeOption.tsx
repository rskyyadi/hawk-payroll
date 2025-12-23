export enum TYPE_COMPONENT {
    INCOME = '1',
    DEDUCTION = '2',
}

// Opsi untuk select
export const TYPE_COMPONENT_OPTION = [
    { value: TYPE_COMPONENT.INCOME, label: 'INCOME' },
    { value: TYPE_COMPONENT.DEDUCTION, label: 'DEDUCTION' },
];

// = untuk menampilkan label dari value
export const getTypeLabel = (value: string): string => {
    const found = TYPE_COMPONENT_OPTION.find((opt) => opt.value === value);
    return found ? found.label : 'Unknown';
};