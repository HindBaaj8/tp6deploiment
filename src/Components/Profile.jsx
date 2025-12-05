import { useParams } from "react-router-dom";

export default function Profile(){
    let {userId,nom}=useParams();
    return(
        <div>
            <h1>Profile page de {userId} ayant le nom {nom}</h1>
        </div>
    )
}