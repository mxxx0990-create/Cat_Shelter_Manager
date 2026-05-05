'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { cats } from '../(admin)/dashboard/cats/page';
import Link from 'next/link';


export default function Search() {

    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()

    const handleSearch = useDebouncedCallback((term: string) => {

        const params = new URLSearchParams(searchParams)
        if (term) {
            params.set('query', term)
        }
        else {
            params.delete('query')
        }
        replace(`${pathname}?${params.toString()}`)
    }, 150)

    const goToCreat = () => {
        <Link href="/dashboard/cats/create" />
    }

    return (
        <>
            <div className='flex justify-center items-center'>

                <input
                    placeholder="🔍  Search your kitty..."
                    onChange={(e) => handleSearch(e.target.value)}
                    defaultValue={searchParams.get('query')?.toString()}
                    className="peer block w-full rounded-xl p-2 m-2.5 border-2 border-pink-200 "
                />


                <Link
                    href="/dashboard/cats/create" 
                    className='w-30 h-12 bg-pink-500 hover:bg-pink-400 rounded-2xl flex justify-center items-center'
                >
                    Creat
                </Link>

            </div>





        </>
    )

}