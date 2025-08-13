import { useParams } from "react-router-dom";
import { articles, type IArticle } from "../../api/mock";
import style from "./Article.module.scss";

export const Article = () => {
  const { id } = useParams();
  const item = articles.find((item: IArticle) => item.id === id);
  return <span className={style.content}>{item?.content}</span>;
};
