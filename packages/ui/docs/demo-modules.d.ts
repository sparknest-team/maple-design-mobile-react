declare module "virtual:demo-source-modules" {
  const modules: Record<string, object>;
  export default modules;
}

declare module "*?standalone" {
  const source: string;
  export default source;
}
