import Footer from '@/Partials/Footer';
import Navbar from '@/Partials/Navbar';

export default function GuestLayout({ children }) {
    return (<>
        <Navbar />
        {children}
        <Footer />
    </>);
}
