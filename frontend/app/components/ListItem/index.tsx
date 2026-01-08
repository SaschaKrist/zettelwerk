
import type { Item } from './../../types/Item';

const styles = {
    listItem: {
        padding: 10,
        margin: 10,
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gridColumnGap: 10,
        alignItems: 'center',
        borderRadius: 5,
        color: 'white',
    },
    deleteButton: {
        border: 'solid 2px var(--color-error)',
        color: 'var(--color-error)',
        borderRadius: 5,
        padding: '5px 10px',
        cursor: 'pointer',
    },
    checkboxWrapper: {
        display: 'flex',
    },
    nameWrapper: {
        minWidth: 0,
        overflow: 'hidden',
        whiteSpace: 'nowrap' as const,
        textOverflow: 'ellipsis',
    },
}

interface ListeItemProps {
    checkItem: (id: Item['_id'], bought: Item['bought']) => void;
    deleteItem: (id: Item['_id']) => void;
    item: Item;
}

const ListeItem = ({
    checkItem,
    deleteItem,
    item
}: ListeItemProps) => {
    return (
        <div style={{
            ...styles.listItem,
            ...{
                backgroundColor: item.bought ?
                    'var(--color-primary-dark) ' :
                    'var(--color-primary)',
            }
        }}
        >
            <div style={styles.checkboxWrapper}>
                <input type="checkbox" checked={item.bought} onChange={(event) => {
                    checkItem(item._id, event.target.checked)
                }} />
            </div>
            <div style={{
                ...styles.nameWrapper,
                ...{
                    textDecoration: item.bought ? 'line-through' : 'none',
                }
            }}>
                {item.name}
            </div>
            <div >
                <button style={styles.deleteButton} onClick={() => {
                    deleteItem(item._id);
                }}>Delete</button>
            </div>
        </div >
    )

};

export default ListeItem;
