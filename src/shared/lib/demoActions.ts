import { toast } from "sonner";

type DownloadJsonOptions = {
  successTitle?: string;
  successDescription?: string;
};

export function downloadJsonFile(
  filename: string,
  data: unknown,
  options: DownloadJsonOptions = {},
) {
  if (typeof window === "undefined") {
    return;
  }

  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], {
    type: "application/json;charset=utf-8",
  });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename.endsWith(".json") ? filename : `${filename}.json`;
  document.body.append(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 0);

  toast.success(options.successTitle ?? "Export ready", {
    description:
      options.successDescription ??
      `${link.download} was downloaded from the current admin view.`,
  });
}
