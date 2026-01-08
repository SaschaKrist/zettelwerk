import ShoppingListItems from './components/ShoppingListItems';

export function meta() {
    return [
        { title: 'Zettelwerk' },
        {
            name: 'description',
            content: 'The ultimate shopping list app.'
        },
    ];
}

const styles = {
    page: {
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
    },
    container: {
        width: 'min(100vw, 730px)',
    },
    title: {
        margin: '20px 0',
        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
        fontFamily: 'serif',
        transform: 'rotate(-2deg)',
        color: 'var(--color-offwhite)',
        textAlign: 'center' as const,
    }
}

export default function ShoppingList() {
    return (
        <div style={styles.page}>
            <main style={styles.container}>
                <h1 style={styles.title}>Zettelwerk</h1>
                <ShoppingListItems />
            </main>
        </div >
    );
}
