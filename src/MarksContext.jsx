import React, { createContext, useState } from 'react'
export const MarksContext = createContext();
export default function MarksProvider({ children }) {
        const [marks, setMarks] = useState([]);
        function addMarks(newMarks) {
            setMarks([...marks, newMarks]);
        }
    return (
        <MarksContext.Provider value={{ marks, addMarks }}>
            {children}
        </MarksContext.Provider>
    )
}