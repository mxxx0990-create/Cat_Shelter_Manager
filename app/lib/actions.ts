'use server';
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cats } from "./data";
import z from "zod";



// Короче барои ошибка додан ё что-то пошло не так буд показывать таке данние 
export type State = {
    errors?: {
        name?: string[];
        age?: string[];
        breed?: string[];
        status?: string[];
    };
    message?: string | null;
    fields?: { 
        name?: string;
        age?: string;
        breed?: string;
        status?: string;
    };
}


// Короче createCat-мо бояд 2 АРГУМЕНТ гирад 
// 1. prevState - это предыдущее состояние
// 2. formData - это все данние из нашего форми из inputov
export  async  function createCat(prevState: State, formData: FormData ) {

    // И да прежде чем использват ZOD нужно сначала создать его архитектурру и проверку одновременно
    const forZOD = z.object({
        name: z.string().min(1, "Имя обязательно"),
        age: z.coerce.number().int().gt(0, "Возраст должен быть больше 0"),
        breed: z.string().min(2, "Укажите породу"),
        status: z.enum(['Happy', 'Waiting', 'Sick'], {
            errorMap: () => ({ message: "Выберите статус!" })
        })
    });

    // Передаем данные "как есть" из formData
    // validatedFields - это не просто имя это просто метод у которого есть метод .success
    // .success через хами мо метонем праверка кнем ки агар данихо наёмада боша ошибка парто
    // ээ и списиалный ном validatedFields дуруг бдай чезе мефорать мон хамашда хаст
    // и вот forZOD.safeParse и будет типа наш Zod
    const validatedFields = forZOD.safeParse({
        name: formData.get('name'),
        age: formData.get('age'),
        breed: formData.get('breed'),
        status: formData.get('status'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Ошибка заполнения полей',
            // Возвращаем данные обратно, чтобы поля не очистились
            fields: {
                name: formData.get('name') as string,
                age: formData.get('age') as string,
                breed: formData.get('breed') as string,
                status: formData.get('status') as string,
            }
        };
    }

    // Если всё ок — добавляем ID и пушим
    const finalData = {
        ...validatedFields.data,
        id: Date.now().toString(),
    };
   


    cats.push(finalData);
    revalidatePath('/dashboard/cats');
    redirect('/dashboard/cats');
    
    return { errors: {}, message: null };
}


export async function deletCat(id: string) {
   const dell = cats.filter(d => (
        d.id !== id
    ))
    revalidatePath('/dashboard/cats')
    return dell
}