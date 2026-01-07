import ShoppingListItems from './components/ShoppingListItems';

export function meta() {
    return [
        { title: 'New React Router App' },
        { name: 'description', content: 'Welcome to React Router!' },
    ];
}

export default function ShoppingList() {
    return <div >
        <h2>Shopping List</h2>
        <ShoppingListItems />
    </div >;
}
