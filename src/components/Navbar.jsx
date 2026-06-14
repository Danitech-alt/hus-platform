import { Nav, Logo, Menu, NavLink, MobileMenuButton, MobileMenu, MobileLink, Overlay, Actions, AuthButton, MobileTop,
    MobileBottom, Socials, SocialIcon }from "../styles/Navbar.styles"
import logo from "../assets/logorbg.PNG"
import { useState } from "react"
import { FaHome, FaLaptop, FaMobileAlt, FaTools, FaDownload, FaFacebookF, FaTiktok, FaWhatsapp, FaYoutube, FaEnvelope } from "react-icons/fa"
import { Link } from "react-router-dom";

function Navbar () {

    const [open, setOpen] = useState(false)

    return (
        <>
            <Nav>
                {/* LOGO */}
                <Logo>
                    <img src={logo} alt="" />
                </Logo>

                {/* DESKTOP MENU */}
                <Menu>
                    <NavLink to="/">Accueil</NavLink>
                    <NavLink to="/computers">Ordinateurs</NavLink>
                    <NavLink to="/Phones">Téléphones</NavLink>
                    <NavLink to="/Services">Maintenance</NavLink>
                    <NavLink >Téléchargements</NavLink>
                </Menu>

                {/* RIGHT SIDE */}
                <Actions>

                    {/* LOGIN BUTTON */}
                    <NavLink href="#">S’inscrire</NavLink>
                    <AuthButton href="#">
                        Connexion
                    </AuthButton>

                    {/* MOBILE BURGER */}
                    <MobileMenuButton onClick={() => setOpen(!open)}>
                        {open ? "✕" : "☰"}
                    </MobileMenuButton>

                </Actions>

            </Nav>

            {/* OVERLAY */}
            <Overlay open={open} onClick={() => setOpen(false)} />

            {/* MOBILE MENU */}
            <MobileMenu open={open}>

                {/* TOP SECTION */}
                <MobileTop>

                    <img src={logo} alt="logo" />

                    <h3>Bienvenue ! </h3>

                    <p>
                        Nous sommes là pour vous offrir
                        des produits et services tech fiables.
                    </p>

                </MobileTop>


                {/* MENU LINKS */}

                <MobileLink href="#">
                    <FaHome />
                    <NavLink to="/">Accueil</NavLink>
                </MobileLink>

                <MobileLink href="#">
                    <FaLaptop />
                   <NavLink to="/computers">Ordinateurs</NavLink>
                </MobileLink>

                <MobileLink href="#">
                    <FaMobileAlt />
                    <NavLink to="/Phones">Téléphones</NavLink>
                </MobileLink>

                <MobileLink href="#">
                    <FaTools />
                    <NavLink to="/Services">Maintenance</NavLink>
                </MobileLink>

                <MobileLink href="#">
                    <FaDownload />
                    <NavLink >Téléchargements</NavLink>
                </MobileLink>


                {/* BOTTOM SECTION */}

                <MobileBottom>

                    {/* SOCIALS */}

                    <Socials>

                        <SocialIcon href="#">
                            <FaFacebookF />
                        </SocialIcon>

                        <SocialIcon href="#">
                            <FaTiktok />
                        </SocialIcon>

                        <SocialIcon href="#">
                            <FaWhatsapp />
                        </SocialIcon>

                        <SocialIcon href="#">
                            <FaYoutube />
                        </SocialIcon>

                        <SocialIcon href="#">
                            <FaEnvelope />
                        </SocialIcon>

                    </Socials>

                    <small>
                        Des produits et services tech de qualité.
                    </small>

                </MobileBottom>

            </MobileMenu>
        </>
    )
}

export default Navbar