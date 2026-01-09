const styles = {
    textWrapper: {
        minWidth: 0,
        overflow: 'hidden',
        whiteSpace: 'nowrap' as const,
        textOverflow: 'ellipsis',
    },
}

interface ListeItemTextProps {
    text: string;
    textDecoration?: 'none' | 'line-through';
}

const ListeItemText = ({
    text,
    textDecoration = 'none'
}: ListeItemTextProps) => {
    return (
        <div style={{
            ...styles.textWrapper,
            ...{
                textDecoration: textDecoration
            }
        }}>
            {text}
        </div>
    )

};

export default ListeItemText;
