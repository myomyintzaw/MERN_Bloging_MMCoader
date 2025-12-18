import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./Page/HomePage";
import Register from "./Page/Auth/Register";
import Login from "./Page/Auth/Login";
import { Bounce, ToastContainer } from "react-toastify";
import { AuthContextProvider } from "./Context/AuthContext";
import ProfilePage from "./Page/ProfilePage";
import RedirectIfNotAuth from "./Page/RouteMiddleware/RedirectIfNotAuth";
import RedirectIfAuth from "./Page/RouteMiddleware/RedirectIfAuth";
import EditArticle from "./Page/Profile/EditArticle";
import AllArticlePage from "./Page/AllArticlePage";
import ArticleDetail from "./Page/ArticleDetail";




const MainRouter = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Routes>

          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<AllArticlePage />} />
          <Route path="/article/:id" element={<ArticleDetail />} />

          <Route path="/profile" element={
            <RedirectIfNotAuth>
              <ProfilePage />
            </RedirectIfNotAuth>
          } />

            <Route path="/article/edit/:id" element={
            <RedirectIfNotAuth>
              <EditArticle />
            </RedirectIfNotAuth>
          } />

          <Route path="/register" element={<RedirectIfAuth><Register /></RedirectIfAuth>} />
          <Route path="/login" element={<RedirectIfAuth><Login /></RedirectIfAuth>} />
        </Routes>

      </AuthContextProvider>
      <ToastContainer />
    </BrowserRouter>
  )
}

export default MainRouter;