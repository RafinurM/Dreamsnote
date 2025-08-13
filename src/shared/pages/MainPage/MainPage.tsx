// import style from './MainPage.module.scss'; 

import { Articles } from "../../ui/Articles"
import { DreamSender } from "../../ui/DreamSender"

export const MainPage = () => {
    const openModal = (): void => {};
    return (
        <>
        <DreamSender />
              <Articles onClick={openModal} />
        </>

    )
}