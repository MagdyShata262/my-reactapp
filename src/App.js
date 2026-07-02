import "./App.css";
import React from "react";
import Header from "./Header";
import Post from "./post";
import SideMenu from "./SideMenu";

function App() {
  return (
    <div className="App" id="home">
      <Header />

      <main className="App-main">
        <div className="app-layout">
          <section className="posts-column" aria-label="Latest posts">
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </section>

          <aside className="side-column" aria-label="Sidebar navigation">
            <SideMenu />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
