import { useParams } from "react-router"
import Menu from "./Menu";
interface DetailBookPageParams{
    id?:string;
}


export function DetailBooks() {
    const {id}  = useParams() as DetailBookPageParams
    console.log(id);

    return (
        <main>
             {/* <Menu/> */}
            Details du Livre {id}
        </main>
    )

}