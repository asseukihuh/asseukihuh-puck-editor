export function resolvePuckPath(puckPath: string[]): {
  isEdit: boolean;
  path: string;
} {
  const pathString = "/" + (puckPath ? puckPath.join("/") : "");

  if (pathString.endsWith("/edit")) {
    return {
      isEdit: true,
      path: pathString.slice(0, -5) || "/",
    };
  }

  return {
    isEdit: false,
    path: pathString === "/" ? "/" : pathString,
  };
}

export default resolvePuckPath;
