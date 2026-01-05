
type MyExclude<T, K> =  T extends  K ? never : T;

type ExcludeResult = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
