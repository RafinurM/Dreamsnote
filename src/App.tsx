import { useState } from "react";
import style from "./App.module.scss";
import { Articles } from "./shared/ui/Articles";
import { Grid } from "./shared/ui/bgDecoration/grid-ui/Grid";
import { DreamSender } from "./shared/ui/DreamSender/DreamSender";
import { HeaderUI } from "./shared/ui/header-ui/HeaderUI";
import { Modal } from "./shared/ui/Modal/Modal";
import { Profile } from "./shared/ui/Profile";
import { Login } from "./shared/ui/Login";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const openModal = () : void => {
    setIsModalOpen(true);
  }
  const closeModal = ():void => {
    setIsModalOpen(false);
  }

  return (
    <div className={style.app}>
      <HeaderUI />
      <Grid />
      <DreamSender />
      <Articles onClick={openModal}/>
      <Modal  isOpen={false} onClose={closeModal}><div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In impedit saepe fugit necessitatibus reprehenderit fuga dignissimos asperiores maiores ducimus incidunt? Animi non iusto nostrum sequi mollitia quaerat eaque obcaecati fuga. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur repellat officiis ut dolor deleniti voluptatem in voluptates minima nemo tenetur esse porro sequi iure numquam animi perspiciatis explicabo, rem corrupti!</div></Modal>
      <Modal isOpen={false} onClose={closeModal}><Profile /></Modal>
      <Modal isOpen={isModalOpen} onClose={closeModal}><Login /></Modal> 
    </div>
  );
}

export default App;
