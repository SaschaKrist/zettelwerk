import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import type { Item } from './../types/Item';
import { ITEMS_API_URL } from './../constants/api';

const useItems = () => {

    // Keeps track of all fetched items
    const [items, setItems] = useState<Item[]>([]);

    // Fetch items from backend and update state
    const fetchItems = async () => {
        try {
            const response = await axios.get(ITEMS_API_URL);
            const items: Item[] = response.data;
            setItems(items);
        } catch (error) {
            console.error('Error fetching items:', error);
        }
    };

    // Update item's bought status
    const checkItem = useCallback(
        async (id: Item['_id'], bought: Item['bought']) => {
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
        }, []);

    // Delete an item by id
    const deleteItem = useCallback(async (id: Item['_id']) => {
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
    }, []);


    // Add a new item to the list
    const addItem = useCallback(async (name: Item['name']) => {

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
    }, []);

    // Fetch items on initial render
    useEffect(() => {
        fetchItems();
    }, []);


    // Memoized bought and unbought items to keep components clean
    const boughtItems = useMemo(() => {
        return items.filter(item => item.bought).sort((a, b) => {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
    }, [items]);

    const unboughtItems = useMemo(() => {
        return items.filter(item => !item.bought).sort((a, b) => {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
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
