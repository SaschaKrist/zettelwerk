const styles = {
    button: {
        border: 'solid 2px var(--color-background-light-grey)', 
        color: 'var(--color-background-dark-grey)',
        borderRadius: 5,
        padding: '5px 10px',
        cursor: 'pointer',
        fontSize: '.8rem',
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
