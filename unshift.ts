type Unshift<T extends unknown[], K> = [K, ...T];
type ResultUnshift = Unshift<[1, 2], 0>; // [0, 1, 2]
