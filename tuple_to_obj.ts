const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type TupleToObject<T> =
     { [K in keyof T]: T[K] }  
type result = TupleToObject<typeof tuple>
// expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
