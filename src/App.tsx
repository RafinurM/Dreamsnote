// import { useState } from "react";
import style from "./App.module.scss";
import { Articles } from "./shared/ui/Articles";
import { Grid } from "./shared/ui/bgDecoration/grid-ui/Grid";
import { DreamSender } from "./shared/ui/DreamSender/DreamSender";
import { HeaderUI } from "./shared/ui/header-ui/HeaderUI";
import { Modal } from "./shared/ui/Modal/Modal";
import { Profile } from "./shared/ui/Profile";
import { Login } from "./shared/ui/Login";
import { Route, Routes } from "react-router-dom";
import { NotFound404 } from "./shared/pages/NotFound404";
// import { MainPage } from "./shared/pages/MainPage/MainPage";
import { Register } from "./shared/ui/Register";
import { Article } from "./shared/ui/Article";
import { Forgot } from "./shared/ui/Forgot";

function App() {
  // const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className={style.app}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeaderUI />
              <Grid />
              <Articles />
              <DreamSender />
            </>
          }
        ></Route>
        <Route
          path="/login"
          element={
            <Modal>
              <Login />
            </Modal>
          }
        ></Route>
        <Route
          path="/register"
          element={
            <Modal>
              <Register />
            </Modal>
          }
        ></Route>
        <Route 
        path="/forgot"
        element={<Modal><Forgot /></Modal>} >

        </Route>
        <Route
          path="/profile"
          element={
            <Modal>
              <Profile />
            </Modal>
          }
        ></Route>
        <Route
          path="/article/:id"
          element={
            <Modal>
              <Article />
            </Modal>
          }
        ></Route>
        <Route
          path="*"
          element={
            <Modal>
              <NotFound404 />
            </Modal>
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
