import Container from "../ui/Container";
import logo_small from "../../assets/logo_small.svg"
import Button from "../ui/Button";
import { twJoin } from "tailwind-merge";

export default function Navbar ({isLogged, page="home"}) {

    return (
        <Container className="p-8 rounded-b-3xl rounded-t-none flex-row flex items-center justify-between">
            <a href="#">
                <img src={logo_small} />
            </a>
            <div className="inline-flex gap-4">
                <Button label="Search" className={twJoin("bg-transparent", page === "search" && "border-2 border-white")} />

                {isLogged ?
                    <Button label="Profile" className={twJoin("bg-transparent", page === "profile" && "border-2 border-white")} />
                :
                    <>
                        <Button label="Login" className={twJoin("bg-transparent", page === "login" && "border-2 border-white")} />
                        <Button label="Register" className={twJoin("bg-transparent", page === "register" && "border-2 border-white")}  />
                    </>
                }
            </div>

        </Container>
    );

}