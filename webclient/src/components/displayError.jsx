import Alert from '@mui/material/Alert';
import { useState, useEffect } from "react";

function DisplayError({ message }) {
    const [items, setItems] = useState([]);

    useEffect(() => {
        if (!message) return;
        setItems(prev => [...prev, { id: crypto.randomUUID(), text: message }]);
    }, [message]);

    function removeItem(id) {
        setItems(prev => prev.filter(item => item.id !== id));
    }

    return (
        <>
        {items.map(item => (
            <Alert key={item.id} severity="error" onClose={() => removeItem(item.id)}>
                {item.text}
            </Alert>
        ))}
        </>
    );
}

export default DisplayError;