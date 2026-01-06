import { apiDex } from "../cliente";

export async function getMangaByTitle(title: string) {
  const res = await apiDex.get("/manga", {
    params: {
      title,
      limit: 20,
    },
  });

  return res.data.data;
}

export async function getMangaDetails(id: string) {
  const res = await apiDex.get(`/manga/${id}`);
  return res.data.data;
}
