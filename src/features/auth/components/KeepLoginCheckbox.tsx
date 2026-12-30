// 담당: A | 피그마: 06-1
import { Checkbox } from '@/shared/ui';

export interface KeepLoginCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function KeepLoginCheckbox({ checked, onChange }: KeepLoginCheckboxProps) {
  return (
    <Checkbox checked={checked} onChange={onChange}>
      로그인 상태 유지
    </Checkbox>
  );
}
