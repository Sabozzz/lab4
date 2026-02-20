import { useState } from "react";
import AddArticle from "./AddArticle";
import ArticleList from "./ArticleList";

export default function ArticleManager() {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  const onClickAdd = () => {
    if (!title || !summary) return;

    const newArticle = {
      id: Date.now(),
      title,
      summary
    };

    setArticles([...articles, newArticle]);
    setTitle("");
    setSummary("");
  };

  const onClickRemove = (id) => {
    setArticles(articles.filter(article => article.id !== id));
  };

  return (
    <>
      <h1>Article Manager</h1>

      <AddArticle
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary={(e) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
      />

      <ArticleList
        articles={articles}
        onClickRemove={onClickRemove}
      />
    </>
  );
}