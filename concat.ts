type Concat<T extends unknown[], K extends unknown[]> = [T extends Array<infer U> ? U : T ,K extends Array<infer U> ? U : K];

type ResultConcat = Concat<[1], [2]> // expected to be [1, 2]
