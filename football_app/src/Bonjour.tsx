interface CheckPolicieProps {
    confirmerPolicity: string;
    checked: boolean;
    setChecked: (checked: boolean) => void;
}

export function CheckPolicies({ confirmerPolicity, checked, setChecked }: CheckPolicieProps) {
    return (
        <div>
            <label>
                <input 
                    type="checkbox" 
                    name="confirmer"
                    checked={checked}
                    onChange={(e) => {
                        setChecked(e.target.checked);
                    }}
                />
                {confirmerPolicity}
            </label>
        </div>
    );
}
