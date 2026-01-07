import useItems from '../../../../hooks/useItems';

const ShoppingListItems = () => {
    const { items } = useItems();

    return <div>
        Shopping List Items Component
        {items.map(({ name, _id },) => (
            <div key={_id}>{name}</div>
        ))}
    </div>;
};

export default ShoppingListItems;

