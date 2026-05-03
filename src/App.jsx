import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";
function App() {
   // Array of blog posts
  const posts = [
    {
      id: 1,
      title: "First Post",
      date: "May 3, 2026",
      preview: "This is a preview of my first post..."
    },
    {
      id: 2,
      title: "Second Post",
      date: "May 4, 2026",
      preview: "Another short preview..."
    }
  ];

  return (
    <div className="App">
      {/* Header receives blog name */}
     < Header name = "Penzi's Blog" />
    <div>
      {/* About section receives image + description */}
      <About 
        image="https://via.placeholder.com/150"
        about="This is a blog about tech, music, and life."
      />
      {/* ArticleList receives posts array */}
       <ArticleList posts={posts} />
    </div>
    </div>
  );
}

export default App;
