export type InteractionCategory =
  | "Phone"
  | "Messaging"
  | "Work"
  | "Travel"
  | "Places"
  | "Media"
  | "Shopping"
  | "Documents";

export type InteractionMeta = {
  id: string;
  name: string;
  category: InteractionCategory;
  blurb: string;
  interaction: string;
};

export type InteractionProps = {
  /** Called only after the meaningful interaction is finished */
  onComplete?: () => void;
  demo?: boolean;
};
