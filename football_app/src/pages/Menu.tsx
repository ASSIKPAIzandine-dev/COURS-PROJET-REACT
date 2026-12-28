import { Link, NavLink, useNavigation } from "react-router";

export default function () {
    return (
        <nav>
            <ul>
                <li>
                    {/* <a href="/">Home </a> */}
                    {/* <Link to="/"> Home </Link> */}
                    <NavLink
                        to="/"
                        className={(isactive) => isactive ? "i" : ""}         >
                        Home
                    </NavLink>



                </li>
                <li>
                    {/* <a href="/books">Book list</a> */}
                    <Link to="/books" >Book list</Link>
                </li>
                <li>
                    {/* <a href="/teams">Teams</a> */}
                    <Link to="/teams">Teams </Link>
                </li>
            </ul>
        </nav>
    )
} 