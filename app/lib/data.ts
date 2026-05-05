


export interface Cat {
    id: string
    name: string;
    age: number;
    breed: string;
    status: 'Happy' | 'Waiting' | 'Sick'; 
}

export let cats: Cat[] = [

       {
        id: '1',
        name: 'Мурзик',
        age: 2,
        breed: 'Британская',
        status: 'Happy',
    },
   
    {
        id: '2',
        name: 'Барсик',
        age: 5,
        breed: 'Персидская',
        status: 'Waiting',
    },
    {
        id: '3',
        name: 'Снежинка',
        age: 1,
        breed: 'Сиамская',
        status: 'Happy',
    }, 
    
  
];