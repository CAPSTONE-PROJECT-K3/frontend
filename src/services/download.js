import api from "./api";
export async function download(path, filename) {
  let response;
  try { response = await api.get(path, { responseType: "blob" }); }
  catch (error) {
    if (error.response?.data instanceof Blob) {
      try { const body = JSON.parse(await error.response.data.text()); throw new Error(body.message ?? "Unduhan gagal"); }
      catch (parsed) { if (parsed instanceof SyntaxError) throw error; throw parsed; }
    }
    throw error;
  }
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a"); link.href = url; link.download = filename; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
