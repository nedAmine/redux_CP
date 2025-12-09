import { useState } from "react";

export default function usePopup() {
    const [popup, setPopup] = useState({
        visible: false,
        text: "",
        position: { top: 0, left: 0 },
        type: "default"
    });

    const showPopup = (element, text, duration = 3, type = "default") => {
        if (!element) return;

        const rect = element.getBoundingClientRect();

        setPopup({
            visible: true,
            text,
            type,
            position: {
                top: rect.top + window.scrollY - 45,
                left: rect.left + window.scrollX,
            },
        });

        if (duration > 0) {
            setTimeout(() => {
                setPopup(p => ({ ...p, visible: false }));
            }, duration * 1000);
        }
    };

    const closePopup  = () => {
        setPopup(p => ({ ...p, visible: false }));
    };

    return { popup, showPopup, closePopup  };
}

