
import type { Item } from './../../types/Item';

const styles = {
    listItem: {
        backgroundColor: 'lightgrey',
        padding: 10,
        margin: 10,
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gridColumnGap: 10,
        alignItems: 'center',
    }
}

interface ListeItemProps {
    checkItem: (id: Item['_id'], bought: Item['bought']) => void;
    deleteItem: (id: Item['_id']) => void;
    item: Item;
}

const ListeItem = ({ checkItem, deleteItem, item }: ListeItemProps) => {
    return (
        <div style={styles.listItem} >
            <div>
                <input type="checkbox" checked={item.bought} onChange={(event) => {
                    checkItem(item._id, event.target.checked)
                }} />
            </div>
            <div>
                {item.name}
            </div>
            <div>
                <button onClick={() => {
                    deleteItem(item._id);
                }}>Delete</button>
            </div>
        </div>
    )

};

export default ListeItem;
