import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import type { Item } from './../types/Item';

const BACKEND_URL = 'http://localhost:3000';
const ITEMS_API_URL = BACKEND_URL + '/items';


const useItems = () => {
    const [items, setItems] = useState<Item[]>([]);
    const fetchItems = async () => {
        try {
            const response = await axios.get(ITEMS_API_URL);
            const items: Item[] = response.data;
            setItems(items);
        } catch (error) {
            console.error('Error fetching items:', error);
        }
    };

    const checkItem = async (id: Item['_id'], bought: Item['bought']) => {
        if (!id) {
            console.error('Missing item id for updating');
            return;
        }

        try {
            const response = await axios.put(`${ITEMS_API_URL}/${id}`, { bought });
            const updatedItem: Item = response.data;
            setItems((prevItems) =>
                prevItems.map((item) =>
                    item._id === updatedItem._id ? updatedItem : item
                )
            );
        } catch (error) {
            console.error('Error updating item:', error);
        }
    }

    const deleteItem = async (id: Item['_id']) => {
        if (!id) {
            console.error('Missing item id for deletion');
            return;
        }

        try {
            await axios.delete(`${ITEMS_API_URL}/${id}`);
            setItems((prevItems) =>
                prevItems.filter((item) => item._id !== id)
            );
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    }


    const addItem = async (name: Item['name']) => {

        if (!name) {
            alert('Item name cannot be empty');
            return;
        }

        try {

            const newItem: Item = { name, bought: false, createdAt: new Date().toISOString() };
            const response = await axios.post(ITEMS_API_URL, newItem);
            const responseItem: Item = response.data;
            setItems((prevItems) => [...prevItems, responseItem]);

        } catch (error) {
            console.error('Error adding item:', error);
        }
    }

    useEffect(() => {
        fetchItems();
    }, []);

    const boughtItems = useMemo(() => {
        return items.filter(item => item.bought);
    }, [items]);

    const unboughtItems = useMemo(() => {
        return items.filter(item => !item.bought);
    }, [items]);

    return {
        items,
        boughtItems,
        unboughtItems,
        checkItem,
        deleteItem,
        addItem
    };

}

export default useItems;
