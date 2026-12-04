import { createContext, useContext } from "react";
import { DEFAULT_TPB_CATEGORIES } from "@/lib/navigation";
import { getEditorialBoard, getNewsDataset, getPublicationDates } from "@/lib/news";
import { useNewsRequest } from "@/lib/use-news-request";

const initialData = {
  categories: DEFAULT_TPB_CATEGORIES,
  articles: [],
  error: false,
  ...getPublicationDates(),
};
const NewsContext = createContext({ ...initialData, editorialBoard: [], loading: true });

export const useNews = () => useContext(NewsContext);

export default function NewsProvider({ children }) {
  const data = useNewsRequest(getNewsDataset);
  const editorialBoard = useNewsRequest(getEditorialBoard);
  return (
    <NewsContext.Provider value={{
      ...(data || initialData),
      editorialBoard: editorialBoard || [],
      loading: data === null,
    }}>
      {children}
    </NewsContext.Provider>
  );
}
