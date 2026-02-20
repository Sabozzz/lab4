import Card from "./Card";
import ProductList from "./ProductList";
import Section from "./Section";
import RegistrationForm from "./RegistrationForm";
import ArticleManager from "./ArticleManager";
import AddArticle from "./AddArticle";

export default function App() {
  return (
    <>
      <Section title="Cards Section">
        <Card title="First Card">
          <p>This is first card content</p>
        </Card>

        <Card title="Second Card" className="highlight">
          <p>Second card content</p>
        </Card>
      </Section>


      <Section title="Products">
        <ProductList />
      </Section>
      <>
      <RegistrationForm />
    </>
    <ArticleManager />
    </>
    
  );
  
}
