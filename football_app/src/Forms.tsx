
export function UserForm() {
    const handleSubmit = (e) => {

        e.preventDefault();
        console.log("first form");
        console.log(e.target);
        
        const form = new FormData(e.target);
        console.log(form);
        console.log(form.get("username"));


        /**
         * Hook forms
         * useEffecr
         * useref
         * useMemo
         */
    }
    console.log("render");

    return (

        <form onSubmit={handleSubmit} >
            <h1>Formulaire d'enregistrement</h1>
            <div>
                <label htmlFor="username">Username</label> <br />
                <input type="text" name="username" id="username" />
            </div>
            <div>
                <label htmlFor="phone">Phone</label><br />
                <input type="text" name="phone" id="phone" />

            </div>
            <div>
                <label htmlFor="password">Password</label> <br />
                <input type="password" name="password" id="password" />

            </div>
            <div>
                <label htmlFor="confirm_password">Confirm Password</label> <br />
                <input type="password" name="confirm_password" id="confirm_password" />

            </div>



            <button>s'enregistrer</button>


        </form>
    )

}