import  { useState } from 'react';
import useItems from '../../../../hooks/useItems';
import ListItem from './../../../../components/ListItem';



const ShoppingListItems = () => {
    const [newItemName, setNewItemName] = useState('');
    const { items, checkItem, deleteItem, addItem } = useItems();

    return <div>
        Shopping List Items Component
        <div>
        <input type="text" placeholder="Add new item..." onChange={(event) => {
            setNewItemName(event.target.value);
        }} value={newItemName} />
        <button onClick={() => {
            addItem(newItemName);
            setNewItemName('');
        }}>Add Item</button>
        </div>
        {items.map((item,) => (
            <div key={item._id}>
                <ListItem
                    item={item}
                    checkItem={checkItem}
                    deleteItem={deleteItem}
                />
            </div>
        ))}
    </div>;
};

export default ShoppingListItems;

