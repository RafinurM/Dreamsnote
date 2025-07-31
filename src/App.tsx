import style from "./App.module.scss";
import { Articles } from "./shared/ui/Articles";
import { Grid } from "./shared/ui/bgDecoration/grid-ui/Grid";
import { DreamSender } from "./shared/ui/DreamSender/DreamSender";
import { HeaderUI } from "./shared/ui/header-ui/HeaderUI";

function App() {
  return (
    <div className={style.app}>
      <HeaderUI />
      <Grid />
      <DreamSender />
      <Articles />
    </div>
  );
}

export default App;
