export function parseProviderJson(content: string): unknown {
  const repaired = content.replace(/\\(?!["\\/bfnrtu])/g, '\\\\');
  return JSON.parse(repaired);
}
