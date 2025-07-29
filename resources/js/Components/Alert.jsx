import { useEffect } from "react";
import Swal from "sweetalert2";

export default function Alert({ message, title = "Success", icon = "success" }) {
    useEffect(() => {
        Swal.fire({
            title: title,
            text: message,
            icon: icon,
        });
    }, [message, title, icon]);

    return null;
}