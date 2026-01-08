import { useState } from 'react';
import useItems from '@hooks/useItems';
import ListItem from '@components/ListItem';
import ListItemSeperator from '@components/ListItem/ListItemSeperator';

const styles = {
    headerRow: {
        display: 'grid',
        gridTemplateColumns: 'auto 100px',
        gridColumnGap: 10,
        alignItems: 'center' as const,
        marginTop: 20,
        marginBottom: 10,
        marginLeft: 10,
        marginRight: 10,
        borderRadius: 5,
        border: 'solid 2px var(--color-primary)',
    },
    input: {
        padding: 10,
        fontSize: 16,
        minWidth: 50
    },
    button: {
        padding: 10,
        fontSize: 16,
        color: 'var(--color-primary)',
        borderRadius: 5,
        marginTop: -2,
        marginBottom: -2,
        marginRight: -2,
        border: 'solid 2px var(--color-primary)',
    },
    emptyListMessage: {
        textAlign: 'center' as const,
        color: 'var(--color-offwhite)',
        marginTop: 30,
        fontSize: '1.3rem'
    }
};

const ShoppingListItems = () => {
    const [newItemName, setNewItemName] = useState('');
    const {
        checkItem,
        deleteItem,
        addItem,
        boughtItems,
        unboughtItems
    } = useItems();

    return (
        <div>
            <section style={styles.headerRow}>
                <input
                    type='text'
                    style={styles.input}
                    placeholder="Add new item..."
                    onChange={(event) => {
                        setNewItemName(event.target.value);
                    }}
                    value={newItemName} />
                <button
                    style={styles.button}
                    onClick={() => {
                        addItem(newItemName);
                        setNewItemName('');
                    }}>
                    Add item
                </button>
            </section>
            <section>
                {unboughtItems.map((item,) => (
                    <div key={item._id}>
                        <ListItem
                            item={item}
                            checkItem={checkItem}
                            deleteItem={deleteItem}
                        />
                    </div>
                ))}
            </section>
            <ListItemSeperator
                show={
                    boughtItems.length === 0 || unboughtItems.length === 0 ?
                        false :
                        true
                }
            />
            <section>
                {boughtItems.map((item,) => (
                    <div key={item._id}>
                        <ListItem
                            item={item}
                            checkItem={checkItem}
                            deleteItem={deleteItem}
                        />
                    </div>
                ))}
            </section>
            {
                (boughtItems.length === 0 && unboughtItems.length === 0) && (
                    <section>
                        <p style={styles.emptyListMessage}>
                            Add some items to your shopping list!
                        </p>
                    </section>
                )
            }

        </div>
    )
};

export default ShoppingListItems;

