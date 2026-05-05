'use client'

import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";


const links = [
    
    { name: 'Dashboard', href: "/dashboard" },
    { name: 'Cats', href: "/dashboard/cats" }
]

export default function NavLink() {

    const pathname = usePathname()

    return (
        <>

            {
                links.map(link => {

                    return (
                        <Link
                            key={link.name}
                            href={link.href}

                           className={clsx(
                                'flex h-[48px] items-center gap-2 rounded-md p-3 text-sm font-medium transition-colors',
                                {
                                    // если ссылка не активна то будем показываеть этот стил
                                    'text-pink-700 hover:bg-pink-500': pathname !== link.href,

                                    // если ссылка активна то будем показываеть этот стил
                                    'bg-pink-200 text-pink-700 shadow-inner': pathname === link.href
                                }
                            )}
                        >
                            <p>{link.name}</p>
                        </Link>
                    )
                })
            }
        </>
    )
}