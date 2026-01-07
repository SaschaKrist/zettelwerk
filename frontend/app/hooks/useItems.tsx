import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import type { Item } from './../types/Item';


const useItems = () => {
    const [items, setItems] = useState<Item[]>([]);
    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:3000/items');
            const items: Item[] = response.data;
            setItems(items);
        } catch (error) {
            console.error('Error fetching items:', error);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const boughtItems = useMemo(() => {
        return items.filter(item => item.bought);
    }, [items]);

    const unboughtItems = useMemo(() => {
        return items.filter(item => !item.bought);
    }, [items]);

    return { items, boughtItems, unboughtItems };

}

export default useItems;
