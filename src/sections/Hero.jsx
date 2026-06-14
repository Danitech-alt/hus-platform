import {
  HeroContainer,
  WaveBanner,
  Title,
  Subtitle,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  Section,
  TextBlock,
  ImageBlock,
  DotsLine,
  Dot,
  ReviewsSection,
  ReviewGrid,
  ReviewCard,
  ButtonEnSavoirPlus,
  Avatar,
  Stars,
  Name,
  ReviewText,
  LikeSection,
  LikeCount 
} from "../styles/Hero.styles.js"

import { FaStar, FaThumbsUp } from "react-icons/fa"
import { reviews } from "../data/reviews.js"

import Laptop1 from "../assets/laptop3.JPG"
import Accessoires from "../assets/Accessoires.PNG"
import Telephone1 from "../assets/Phone1.PNG"
import maintenance from "../assets/maintenance.PNG"

function Hero() {
  return (
    <HeroContainer>
      <WaveBanner />

      {/* BACKGROUND DOTS */}

      {/* HEADER */}
      <Title>
        Build the future that suits you
      </Title>

      <Subtitle>
        Ordinateurs <span>•</span>
        Téléphones  <span>•</span>
        Accéssoires <span>•</span>
        maintenance<span> </span>
      </Subtitle>

      <ButtonGroup>
        <PrimaryButton>VOIR LES PRODUITS</PrimaryButton>
        <SecondaryButton>NOUS CONTACTER</SecondaryButton>
      </ButtonGroup>

      {/* SECTION 1 */}
      <Section>
        <ImageBlock>
          <img src={Laptop1} alt="PC" />
        </ImageBlock>
        <TextBlock>
          <h2>Ordinateurs Performants</h2>

          <div style={{ color: "#FBB515", marginBottom: "8px" }}>
            ★★★★☆ (4.9)
          </div>

          <p>
            Découvrez des ordinateurs adaptés aux études, au travail, aux performances professionnelles et bien d'autres...
          </p>

          <ButtonEnSavoirPlus>
            En savoir plus
          </ButtonEnSavoirPlus>

        </TextBlock>
      </Section>

      {/* SECTION 2 */}
            <Section>
        <ImageBlock>
          <img src={Telephone1} alt="PC" />
        </ImageBlock>
        <TextBlock>
          <h2>Téléphones Portables</h2>

          <div style={{ color: "#FBB515", marginBottom: "8px" }}>
            ★★★★☆ (4.5)
          </div>

          <p>
            Découvrez des smartphones adaptés à tous vos besoins : communication, divertissement, photographie, productivité et bien plus encore…
          </p>

          <ButtonEnSavoirPlus>
            En savoir plus
          </ButtonEnSavoirPlus>

        </TextBlock>
      </Section>


      {/* SECTION 3 */}
      <Section>
        <ImageBlock>
          <img src={Accessoires} alt="PC" />
        </ImageBlock>
        <TextBlock>
          <h2>Accéssoires Informatiques</h2>

          <div style={{ color: "#FBB515", marginBottom: "8px" }}>
            ★★★★☆ (4.9)
          </div>

          <p>
            Améliorez votre confort et votre productivité grâce à une sélection d’accessoires de qualité…
          </p>

          <ButtonEnSavoirPlus>
            En savoir plus
          </ButtonEnSavoirPlus>


        </TextBlock>
      </Section>


      {/* SECTION 4 */}
      <Section>
        <ImageBlock>
          <img src={maintenance} alt="PC" />
        </ImageBlock>
        <TextBlock>
          <h2>Maintenance</h2>

          <div style={{ color: "#FBB515", marginBottom: "8px" }}>
            ★★★★★ (5)
          </div>

          <p>
            Le docteur des PC s’occupe de tout : des solutions de maintenance informatique fiables pour garantir performance, sécurité et continuité de vos activités…
          </p>

          <ButtonEnSavoirPlus>
            En savoir plus
          </ButtonEnSavoirPlus>
        </TextBlock>
      </Section>


      <DotsLine>
        <Dot active />
        <Dot />
        <Dot active />
        <Dot />
        <Dot active />
    </DotsLine>

    <ReviewsSection>
      <h2>Avis des utilisateurs</h2>

      <ReviewGrid>
        {reviews.map((review) => (
          <ReviewCard key={review.id}>
            <Avatar>
              <img
                src={review.avatar}
                alt={review.name}
              />
            </Avatar>

            <Stars>
              {[...Array(review.rating)].map((_, index) => (
                <FaStar key={index} />
              ))}
            </Stars>

            <Name>
              {review.name}
            </Name>

            <ReviewText>
              {review.comment}
            </ReviewText>

            <LikeSection>
              <FaThumbsUp />
              <LikeCount>
                {review.likes}
              </LikeCount>
            </LikeSection>

          </ReviewCard>
        ))}
      </ReviewGrid>
    </ReviewsSection>

    </HeroContainer>
  )
}

export default Hero