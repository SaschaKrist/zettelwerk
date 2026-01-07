'use client';
import { useState, useEffect } from 'react';

const useItems = () => {
    const [items, setItems] = useState<string[]>(['Item A', 'Item B', 'Item C']);

    useEffect(() => {
        console.log('sasa:9: Hi');
    }, []);


    return { items, setItems };

}

export default useItems;
