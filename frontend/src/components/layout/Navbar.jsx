import Container from "../ui/Container";
import logo_small from "../../assets/logo_small.svg"
import Button from "../ui/Button";

export default function Navbar ({isLogged}) {

    return (
        <Container className="p-8 rounded-b-3xl rounded-t-none flex-row flex items-center">
            <a href="#">
                <img src={logo_small} />
            </a>
            <Button className="bg-transparent" label="Search" />

            {isLogged ?
                <Button label="Profile" className="bg-transparent" />
            :
                <>
                    <Button label="Login" className="bg-transparent" />
                    <Button label="Register" className="bg-transparent"  />
                </>
            }

        </Container>
    );

}