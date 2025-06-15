
import React from 'react';
import { Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface MultiEntryFieldProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
  type?: 'input' | 'textarea';
  rows?: number;
}

const MultiEntryField: React.FC<MultiEntryFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'input',
  rows = 3
}) => {
  const addEntry = () => {
    onChange([...value, '']);
  };

  const removeEntry = (index: number) => {
    const newValue = value.filter((_, i) => i !== index);
    onChange(newValue);
  };

  const updateEntry = (index: number, newValue: string) => {
    const updated = [...value];
    updated[index] = newValue;
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      
      {value.map((entry, index) => (
        <div key={index} className="flex space-x-2">
          {type === 'input' ? (
            <Input
              value={entry}
              onChange={(e) => updateEntry(index, e.target.value)}
              placeholder={placeholder}
              className="flex-1"
            />
          ) : (
            <Textarea
              value={entry}
              onChange={(e) => updateEntry(index, e.target.value)}
              placeholder={placeholder}
              rows={rows}
              className="flex-1"
            />
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => removeEntry(index)}
            className="text-red-600 hover:text-red-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addEntry}
        className="w-full border-dashed border-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add {label}
      </Button>
    </div>
  );
};

export default MultiEntryField;
