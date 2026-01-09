const styles = {
    seperator: {
        height: 2,
        backgroundColor: 'var(--color-offwhite)',
        marginTop: 20,
        marginBottom: 20,
    }
}

interface ListeItemSeperatorProps {
    show: boolean;
}

const ListeItemSeperator = ({
    show
}: ListeItemSeperatorProps) => {

    if (!show) {
        return null;
    }

    return (
        <div style={styles.seperator} />
    )

};

export default ListeItemSeperator;
