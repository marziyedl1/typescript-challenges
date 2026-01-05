type ExampleType = Promise<number>

type MyAwaited<T> = T extends Promise<infer U> ? U : never;

type awaitedResult = MyAwaited<ExampleType> // string