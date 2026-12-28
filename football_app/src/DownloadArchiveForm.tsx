import { useState } from "react";
import { CheckPolicies } from "./Bonjour";

export default function DownloadArchiveForm() {
   
    const [confirmed, setConfirmed] = useState<boolean>(false);

    return (
        <form action="">
           
            <label htmlFor="nom">Nom</label>
            <input type="text" name="nom" id="nom" /> <br />

            <label htmlFor="tel">Tel</label>
            <input type="text" name="tel" id="tel" /> <br />

            <div>
                <CheckPolicies 
                    checked={confirmed}
                    setChecked={setConfirmed}
                    confirmerPolicity="Je confirme avoir lu ce message" 
                />
            </div>

          
            <button type="submit" disabled={!confirmed}>Télécharger</button>
        </form>
    );
}
