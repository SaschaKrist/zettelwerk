const styles = {
    checkboxWrapper: {
        display: 'flex',
    },
}

interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
}

const Checkbox = ({
    checked,
    onChange
}: CheckboxProps) => {
    return (
        <div style={styles.checkboxWrapper}>
            <input
                type="checkbox"
                checked={checked}
                onChange={(event) => {
                    onChange(event.target.checked);
                }} />
        </div>
    )
};

export default Checkbox;
