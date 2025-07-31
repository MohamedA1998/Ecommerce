import { Link } from "@inertiajs/react";

export default function Paginate({ links }) {
    return (
        <nav aria-label="page-navigation">
            <ul className="flex list-style-none">
                {links.map((link) =>
                    link.url ? (
                        <li className={`page-item ${link.active ? 'active' : ''}`} key={link.label}>
                            <Link className={`relative block px-3 py-1.5 text-base ${link.active ? 'bg-blue-400' : ''} text-gray-700 transition-all duration-300 dark:text-gray-400 dark:hover:bg-gray-700 hover:bg-blue-100 rounded-md mr-3 `}
                                href={link.url} dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        </li>
                    ) : (
                        <span key={link.label} dangerouslySetInnerHTML={{ __html: link.label }} className="p-1 mx-1 text-slate-300"></span>
                    )
                )}
            </ul>
        </nav>
    );
}