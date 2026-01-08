const styles = {
    button: {
        border: 'solid 2px var(--color-error)',
        color: 'var(--color-error)',
        borderRadius: 5,
        padding: '5px 10px',
        cursor: 'pointer',
    },
}

interface ListeItemButtonProps {
    onClick: () => void
}

const ListeItemButton = ({
    onClick,
}: ListeItemButtonProps) => {
    return (
        <div >
            <button
                style={styles.button}
                onClick={() => {
                    onClick()
                }}>
                Delete
            </button>
        </div>
    )

};

export default ListeItemButton;
