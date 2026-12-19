declare module "virtual:catalogue-*" {
  const catalogue: Record<string, Partial<Record<"el" | "de", string>>>;
  export default catalogue;
}
