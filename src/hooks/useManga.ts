import { useEffect, useState } from "react";
import { getMangaByTitle } from "../services/manga/manga.service";

export function useManga(search: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    if (!search) return;

    setLoading(true);

    getMangaByTitle(search)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [search]);

  return { data, loading, error };
}
