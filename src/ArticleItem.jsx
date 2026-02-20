import { useState } from "react";

export default function ArticleItem({ article, onClickRemove }) {
  const [isOpened, setIsOpened] = useState(false);

  const handleToggle = () => {
    setIsOpened(!isOpened);
  };

  return (
    <li>
      <h3>{article.title}</h3>

      <button onClick={handleToggle}>
        {isOpened ? "Hide" : "Show"}
      </button>

      <button onClick={() => onClickRemove(article.id)}>
        Remove
      </button>

      {isOpened && <p>{article.summary}</p>}
    </li>
  );
}