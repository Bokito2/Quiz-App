export type Option = {
  id: number;
  text: string;
};

export type Question = {
  id: number;
  question: string;
  options: Option[];
  correctOptionId: number;
};
