import useItems from '../../../../hooks/useItems';

const ShoppingListItems = () => {
    const items = useItems();

    return <div>
        Shopping List Items Component
        {items.items.map((item, index) => (
            <div key={index}>{item}</div>
        ))}
    </div>;
};

export default ShoppingListItems;

