import {
  FooterContainer,
  Grid,
  Column,
  Title,
  Link,
  Bottom,
  SocialIcons,
  IconWrapper,
  Description,
  SocialText,
  SupportLink
} from "../styles/Footer.styles"

import {
  FaFacebookF,
  FaYoutube,
  FaTiktok,
  FaWhatsapp,
  FaEnvelope,
  FaQuestionCircle,
  FaCalendarAlt
} from "react-icons/fa"

function Footer() {

  return (

    <FooterContainer>

      <Grid>

        {/* COLUMN 1 */}
        <Column>

          <Title>HUS Platform</Title>

          <Description>
            Build the future that suits you.
          </Description>

          <Link href="#">
            Politique de confidentialité
          </Link>

          <Link href="#">
            Conditions d’utilisation
          </Link>

        </Column>


        {/* COLUMN 2 */}
        <Column>

          <Title>Entreprise</Title>

          <Link href="#">À propos</Link>

          <Link href="#">Mission</Link>

          <Link href="#">Maintenance</Link>

          <Link href="#">Contact</Link>

        </Column>


        {/* COLUMN 3 */}
        <Column>

          <Title>Produits</Title>

          <Link href="#">Ordinateurs</Link>

          <Link href="#">Téléphones</Link>

          <Link href="#">Accessoires</Link>

        </Column>


        {/* COLUMN 4 */}
        <Column>

          <Title>Support</Title>

          <SupportLink href="#">
            <FaWhatsapp />
            WhatsApp
          </SupportLink>

          <SupportLink href="#">
            <FaQuestionCircle />
            Aide
          </SupportLink>

          <SupportLink href="#">
            <FaCalendarAlt />
            Rendez-vous
          </SupportLink>

          <SupportLink href="mailto:simojean@hus.com">
            <FaEnvelope />
            simojean@hus.com
          </SupportLink>

        </Column>

      </Grid>


      {/* SOCIALS */}

      <SocialText>
        Suivez-nous sur nos pages
      </SocialText>

      <SocialIcons>

        <IconWrapper href="https://facebook.com">
          <FaFacebookF />
        </IconWrapper>

        <IconWrapper href="https://youtube.com">
          <FaYoutube />
        </IconWrapper>

        <IconWrapper href="https://wa.me/xxxxxxxx">
          <FaWhatsapp />
        </IconWrapper>

        <IconWrapper href="https://tiktok.com">
          <FaTiktok />
        </IconWrapper>

      </SocialIcons>


      {/* COPYRIGHT */}

      <Bottom>
        © {new Date().getFullYear()} HUS Platform.
        Tous droits réservés.
      </Bottom>

    </FooterContainer>
  )
}

export default Footer