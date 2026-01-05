type MyPick<T, K extends keyof T> = {
  [P in K]: T[K];
};

interface TodoPeak {
  title: string;
  description: string;
  completed: boolean;
}

type TodoPreview = MyPick<TodoPeak, 'title' | 'completed'>;