export const workRequest = "pencil:open-work";

export function openWork(path: string) {
  const request = new CustomEvent(workRequest, {
    detail: path,
    cancelable: true,
  });
  if (window.dispatchEvent(request)) window.location.assign(path);
}
