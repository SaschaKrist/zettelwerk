import type { Item } from '@typins/Item';
import Checkbox from '@components/Checkbox';
import ListeItemText from './ListItemText';
import ListeItemButton from './ListItemButton';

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
        height: 65,
    },
}

interface ListItemProps {
    checkItem: (id: Item['_id'], bought: Item['bought']) => void;
    deleteItem: (id: Item['_id']) => void;
    item: Item;
}

const ListItem = ({
    checkItem,
    deleteItem,
    item
}: ListItemProps) => {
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
            <Checkbox
                checked={item.bought}
                onChange={(checked) => {
                    checkItem(item._id, checked);
                }}
            />
            <ListeItemText
                text={item.name}
                textDecoration={item.bought ? 'line-through' : 'none'}
            />
            <ListeItemButton
                onClick={() => {
                    deleteItem(item._id)
                }} />
        </div >
    )

};

export default ListItem;
