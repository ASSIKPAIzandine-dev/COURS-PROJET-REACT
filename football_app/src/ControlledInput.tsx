import { useState } from "react";

export function RegisterForm() {
    console.log("rendu");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("")

    return (
        <div>
            <h1>Connexion</h1>
            <label htmlFor="username" style={{ "justifyItems": "center" }}  >Username</label> <br />
            <input type="text" onChange={(e) => {
                console.log(e.target.value);
                console.log(e.currentTarget.value);
                //setUsername(e.target.value)

            }}
                value={username} style={{ "textAlign": "center" }} /> <br />

            {/* <label htmlFor="password">Password</label> <br />
            <input type="password" onChange={(e) => { setPassword(e.target.value) }} /> */}

            <h2>Username ={username}</h2>
            {/* <h3>Password = {password}</h3> */}

        </div>
    )
}
