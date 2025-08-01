import style from "./App.module.scss";
import { Articles } from "./shared/ui/Articles";
import { Grid } from "./shared/ui/bgDecoration/grid-ui/Grid";
import { DreamSender } from "./shared/ui/DreamSender/DreamSender";
import { HeaderUI } from "./shared/ui/header-ui/HeaderUI";
import { Modal } from "./shared/ui/Modal/Modal";

function App() {
  return (
    <div className={style.app}>
      <HeaderUI />
      <Grid />
      <DreamSender />
      <Articles />
      <Modal  onClose={() => {}}><div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In impedit saepe fugit necessitatibus reprehenderit fuga dignissimos asperiores maiores ducimus incidunt? Animi non iusto nostrum sequi mollitia quaerat eaque obcaecati fuga. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur repellat officiis ut dolor deleniti voluptatem in voluptates minima nemo tenetur esse porro sequi iure numquam animi perspiciatis explicabo, rem corrupti!</div></Modal>
    </div>
  );
}

export default App;
