import Alert from "@/Components/Alert";
import Footer from "@/Partials/Footer";
import Navbar from "@/Partials/Navbar";
import { usePage } from "@inertiajs/react";
export default function AppLayout({ children }) {
    const user = usePage().props.auth.user;
    const errors = usePage().props.errors;
    const message = usePage().props.message;

    return (<>
        {message && (
            <Alert message={message} title="Success" />
        )}

        {errors && Object.keys(errors).length > 0 && (
            <Alert message={Object.values(errors).at(0)} title="Oops We Have Error" icon="error" />
        )}

        <Navbar />
        {children}
        <Footer />
    </>);
}