import NavLink from "../ui/admin/nav-links"




export default function AdminLayout({ children }: { children: React.ReactNode }) {


    return (
        <>
            <div className="flex h-screen bg-rose-50 ">

                <aside className="flex w-64  flex-col border-r bg-white shadow-sm">

                    <div className="flex h-40 items-end l bg-pink-600 p-6">

                        <h1 className="text-xl font-bold mb-10">Cat Admin</h1>
                    </div>

                    <nav>

                        <NavLink />


                    </nav>



                </aside>


                <main className=" flex-1 bg-pink-500 p-8 overflow-y-auto text-slate-100">
                    <div className="rounded-3xl bg-white p-8 shadow-sm min-h-full text-slate-800">

                        {children}

                    </div>


                </main>

            </div>
        </>
    )

}

// children — это специальный пропс в React, который говорит: «Сюда я вставлю то, что находится внутри этого компонента
// типа когда ты заходишь на страницу движок берет содержимое твоего page.tsx и автоматически "просовывает" его в layout.tsx вместо слова {children}.
//  короче Layout без children это просто обычный компонент но мы даём children чтобы наши страничи попадали и брани нашу стили типа нашу макет

// React.ReactNode
// Поскольку мы используем TypeScript, мы обязаны сказать программе: «Эй, в пропсе children может прийти что угодно, что умеет рисовать React».
// React.ReactNode — это самый широкий тип. Он означает, что внутрь можно передать:
// Другой компонент.

// Обычный HTML-тег (например, <div>).

// Просто текст или число.

// Даже null (если мы ничего не хотим показывать).